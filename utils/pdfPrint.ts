import { Platform, Alert } from 'react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

/** A4 @ 72dpi; matches CSS @page size:A4 in pdfHtml. */
const PDF_WIDTH = 595;
const PDF_HEIGHT = 842;

const printToPdfFile = (html: string) =>
  Print.printToFileAsync({
    html,
    width: PDF_WIDTH,
    height: PDF_HEIGHT,
    ...(Platform.OS === 'ios'
      ? {
          margins: {
            top: 36,
            bottom: 40,
            left: 40,
            right: 40,
          },
        }
      : {}),
    ...(Platform.OS === 'android' ? { textZoom: 100 } : {}),
  });

/**
 * Presents the order HTML as a PDF on native (generate + share sheet) or opens the
 * browser print dialog on web (user can choose “Save as PDF”). expo-print’s
 * `printToFileAsync` on web does not return a file or base64 — it only calls `window.print()`,
 * so we use an iframe + print there instead of reading `result.base64`.
 */
export async function presentOrderPdf(html: string): Promise<void> {
  if (Platform.OS === 'web') {
    printHtmlInWebBrowser(html);
    return;
  }

  let result: Awaited<ReturnType<typeof printToPdfFile>>;
  try {
    result = await printToPdfFile(html);
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Unknown error';
    throw new Error(`PDF generation failed: ${msg}`);
  }

  if (!result?.uri) {
    throw new Error('PDF was not created');
  }

  const canShare = await Sharing.isAvailableAsync();
  if (canShare) {
    try {
      await Sharing.shareAsync(result.uri, {
        mimeType: 'application/pdf',
        dialogTitle: 'Share request summary',
        UTI: 'com.adobe.pdf',
      });
    } catch {
      // User may have dismissed the share sheet; still consider success if PDF exists.
    }
  } else {
    Alert.alert(
      'PDF ready',
      'Sharing is not available on this device. Your PDF was saved to the app cache.',
      [{ text: 'OK' }]
    );
  }
}

function printHtmlInWebBrowser(html: string): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    throw new Error('Print is only available in a browser');
  }

  // Write + print in the same synchronous turn as the tap so the browser keeps user activation
  // (deferred onload handlers often block window.print()).
  const iframe = document.createElement('iframe');
  iframe.setAttribute(
    'style',
    'position:fixed;right:0;bottom:0;width:0;height:0;border:0;opacity:0;pointer-events:none;'
  );
  document.body.appendChild(iframe);
  const doc = iframe.contentDocument ?? iframe.contentWindow?.document;
  const win = iframe.contentWindow;
  if (!doc || !win) {
    document.body.removeChild(iframe);
    throw new Error('Could not create print frame');
  }
  doc.open();
  doc.write(html);
  doc.close();
  win.focus();
  win.print();
  window.setTimeout(() => {
    try {
      document.body.removeChild(iframe);
    } catch {
      /* ignore */
    }
  }, 1500);
}
