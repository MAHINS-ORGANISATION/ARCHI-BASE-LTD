import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useAppScreenInsets } from '../../hooks/useAppScreenInsets';
import { useStore, UserProfile } from '../../store/useStore';
import { useAppTheme } from '../../hooks/useAppTheme';
import { Save, Trash2, Edit3, User } from 'lucide-react-native';

const EMOJIS = [
  '\u{1F464}', '\u{1F468}\u{200D}\u{1F4BB}', '\u{1F469}\u{200D}\u{1F4BB}',
  '\u{1F9B8}\u{200D}\u{2642}\u{FE0F}', '\u{1F9B8}\u{200D}\u{2640}\u{FE0F}', '\u{1F977}',
  '\u{1F9D1}\u{200D}\u{1F680}', '\u{1F468}\u{200D}\u{1F52C}', '\u{1F469}\u{200D}\u{1F3EB}',
  '\u{1F9D1}\u{200D}\u{1F4BC}', '\u{1F47E}', '\u{1F916}', '\u{1F43B}\u{200D}\u{2744}\u{FE0F}',
  '\u{1F98A}',
];

export default function Profile() {
  const { insets, drawerScrollEnd, keyboardScrollExtra } = useAppScreenInsets();
  const profile = useStore((s) => s.profile);
  const setProfile = useStore((s) => s.setProfile);
  const t = useAppTheme();
  const [isEditing, setIsEditing] = useState(!profile);

  const [name, setName] = useState(profile?.name || '');
  const [email, setEmail] = useState(profile?.email || '');
  const [phone, setPhone] = useState(profile?.phone || '');
  const [company, setCompany] = useState(profile?.company || '');
  const [emoji, setEmoji] = useState(profile?.emoji || '\u{1F464}');

  const {
    background: bgColor,
    surface: surfaceColor,
    text: textColor,
    muted: mutedColor,
    border: borderColor,
    inputBg,
    emojiPickerBg,
    emojiSelectedBg,
  } = t;

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Validation Error', 'Name is required to create a profile.');
      return;
    }
    const newProfile: UserProfile = { name, email, phone, company, emoji };
    setProfile(newProfile);
    setIsEditing(false);
  };

  const handleDelete = () => {
    Alert.alert('Delete Profile', 'Are you sure you want to delete your profile?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          setProfile(null);
          setName('');
          setEmail('');
          setPhone('');
          setCompany('');
          setEmoji('\u{1F464}');
          setIsEditing(true);
        },
      },
    ]);
  };

  const viewContentStyle = [
    styles.content,
    styles.contentView,
    { paddingBottom: drawerScrollEnd },
  ];

  const editContentStyle = [
    styles.content,
    styles.contentEdit,
    { paddingBottom: drawerScrollEnd + keyboardScrollExtra },
  ];

  if (!isEditing && profile) {
    return (
      <ScrollView
        style={[styles.container, { backgroundColor: bgColor }]}
        contentContainerStyle={viewContentStyle}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.card, { backgroundColor: surfaceColor, borderColor }]}>
          <View style={styles.header}>
            <View style={[styles.emojiContainer, { backgroundColor: emojiPickerBg, borderColor }]}>
              <Text style={styles.largeEmoji}>{profile.emoji}</Text>
            </View>
            <Text style={[styles.name, { color: textColor }]}>{profile.name}</Text>
            <Text style={[styles.companyText, { color: mutedColor }]}>
              {profile.company || 'Independent'}
            </Text>
          </View>

          <View style={styles.infoSection}>
            {[
              { label: 'Email', value: profile.email },
              { label: 'Phone', value: profile.phone },
              { label: 'Company', value: profile.company },
            ].map((row) => (
              <View key={row.label} style={[styles.infoRow, { borderBottomColor: borderColor }]}>
                <Text style={[styles.infoLabel, { color: mutedColor }]}>{row.label}</Text>
                <Text style={[styles.infoValue, { color: textColor }]}>{row.value || 'N/A'}</Text>
              </View>
            ))}
          </View>

          <View style={styles.actionButtons}>
            <TouchableOpacity style={[styles.button, styles.editBtn]} onPress={() => setIsEditing(true)}>
              <Edit3 color="#fff" size={20} />
              <Text style={styles.buttonText}>Edit Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, styles.deleteBtn]} onPress={handleDelete}>
              <Trash2 color="#fff" size={20} />
              <Text style={styles.buttonText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    );
  }

  const keyboardOffset = Platform.select({
    ios: insets.top + 12,
    android: 0,
    default: 0,
  });

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={keyboardOffset}
    >
      <ScrollView
        style={[styles.container, { backgroundColor: bgColor }]}
        contentContainerStyle={editContentStyle}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled
      >
          <View style={[styles.card, { backgroundColor: surfaceColor, borderColor }]}>
          <View style={styles.editHeader}>
            <View style={[styles.editIconWrap, { backgroundColor: t.iconCircleBg }]}>
              <User color={t.muted} size={28} />
            </View>
            <Text style={[styles.editTitle, { color: textColor }]}>
              {profile ? 'Edit Profile' : 'Create Profile'}
            </Text>
            <Text style={[styles.editSubtitle, { color: mutedColor }]}>
              Set up your profile to personalize your ordering experience.
            </Text>
          </View>

          <Text style={[styles.pickerLabel, { color: textColor }]}>Choose avatar</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={[styles.emojiPicker, { backgroundColor: emojiPickerBg }]}
            contentContainerStyle={styles.emojiPickerContent}
            keyboardShouldPersistTaps="handled"
          >
            {EMOJIS.map((e) => (
              <TouchableOpacity
                key={e}
                style={[
                  styles.emojiOption,
                  emoji === e && [styles.emojiSelected, { backgroundColor: emojiSelectedBg }],
                ]}
                onPress={() => setEmoji(e)}
              >
                <Text style={styles.emojiText}>{e}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.form}>
            {[
              { label: 'Full Name *', value: name, setter: setName, placeholder: 'John Doe', kb: 'default' as const },
              { label: 'Email Address', value: email, setter: setEmail, placeholder: 'john@example.com', kb: 'email-address' as const },
              { label: 'Phone Number', value: phone, setter: setPhone, placeholder: '+1 234 567 8900', kb: 'phone-pad' as const },
              { label: 'Company', value: company, setter: setCompany, placeholder: 'ARCHI BASE LTD', kb: 'default' as const },
            ].map((field) => (
              <View key={field.label} style={styles.inputGroup}>
                <Text style={[styles.label, { color: textColor }]}>{field.label}</Text>
                <TextInput
                  style={[styles.input, { backgroundColor: inputBg, color: textColor, borderColor }]}
                  value={field.value}
                  onChangeText={field.setter}
                  placeholder={field.placeholder}
                  placeholderTextColor={mutedColor}
                  keyboardType={field.kb}
                  autoCapitalize={field.kb === 'email-address' ? 'none' : 'words'}
                  returnKeyType={field.kb === 'email-address' ? 'next' : 'default'}
                  blurOnSubmit={false}
                />
              </View>
            ))}

            <TouchableOpacity style={[styles.button, styles.saveBtn]} onPress={handleSave}>
              <Save color="#fff" size={20} />
              <Text style={styles.buttonText}>Save Profile</Text>
            </TouchableOpacity>
            {profile && (
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setIsEditing(false)}>
                <Text style={[styles.cancelBtnText, { color: mutedColor }]}>Cancel</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1 },
  content: { padding: 20 },
  /** View mode: center card when content is short */
  contentView: { flexGrow: 1, justifyContent: 'center', minHeight: '100%' },
  /** Edit mode: start from top, extra bottom padding so fields scroll above keyboard */
  contentEdit: { flexGrow: 1, justifyContent: 'flex-start' },
  card: { borderRadius: 24, padding: 24, borderWidth: 1, elevation: 5 },

  header: { alignItems: 'center', marginBottom: 24 },
  emojiContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    elevation: 4,
  },
  largeEmoji: { fontSize: 50 },
  name: { fontSize: 24, fontWeight: '800', marginBottom: 4 },
  companyText: { fontSize: 14, fontWeight: '500' },

  infoSection: { marginBottom: 24 },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  infoLabel: { fontSize: 14, fontWeight: '600' },
  infoValue: { fontSize: 14, fontWeight: '500' },

  editHeader: { alignItems: 'center', marginBottom: 20 },
  editIconWrap: {
    width: 64,
    height: 64,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  editTitle: { fontSize: 24, fontWeight: '800', marginBottom: 8 },
  editSubtitle: { fontSize: 14, textAlign: 'center', lineHeight: 20 },

  pickerLabel: { fontSize: 13, fontWeight: '700', marginBottom: 10, marginLeft: 4 },
  emojiPicker: {
    borderRadius: 16,
    marginBottom: 20,
  },
  emojiPickerContent: { padding: 8 },
  emojiOption: { padding: 8, borderRadius: 12, marginRight: 4 },
  emojiSelected: { borderRadius: 12 },
  emojiText: { fontSize: 28 },

  form: {},
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 13, fontWeight: '700', marginLeft: 4, marginBottom: 8 },
  input: {
    height: 54,
    borderRadius: 16,
    paddingHorizontal: 16,
    fontSize: 15,
    borderWidth: 1,
    fontWeight: '500',
  },
  actionButtons: {},
  button: {
    flexDirection: 'row',
    height: 54,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  editBtn: { backgroundColor: '#0A2540' },
  deleteBtn: { backgroundColor: '#EF4444' },
  saveBtn: { backgroundColor: '#0A2540', marginTop: 8 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700', marginLeft: 10 },
  cancelBtn: { height: 50, justifyContent: 'center', alignItems: 'center' },
  cancelBtnText: { fontSize: 16, fontWeight: '600' },
});
