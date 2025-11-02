import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { EmoticonStackParamList } from '@/navigation/types';
import { useAppDispatch, useAppSelector } from '@/store';
import { uploadEmoticon } from '@/store/slices/emoticonSlice';
import { Button, Input, SafeArea } from '@/components/common';
import { lightColors } from '@/theme/colors';
import { spacing, borderRadius } from '@/theme/spacing';
import { fontSize, fontWeight } from '@/theme/typography';

type Props = StackScreenProps<EmoticonStackParamList, 'UploadEmoticon'>;

const UploadEmoticonScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { isLoading } = useAppSelector((state) => state.emoticon);

  const [name, setName] = useState('');
  const [tags, setTags] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [selectedFile, setSelectedFile] = useState<any>(null);

  const handleSelectFile = () => {
    // Implement image picker
  };

  const handleUpload = async () => {
    if (!selectedFile || !name) {
      return;
    }

    try {
      await dispatch(
        uploadEmoticon({
          file: selectedFile,
          name,
          tags: tags.split(',').map((tag) => tag.trim()),
          categoryId: 'default',
          isPublic,
        })
      ).unwrap();
      navigation.goBack();
    } catch (err) {
      // Error handling
    }
  };

  return (
    <SafeArea>
      <ScrollView style={styles.container}>
        <View style={styles.form}>
          <TouchableOpacity
            style={styles.fileSelector}
            onPress={handleSelectFile}>
            <Text style={styles.fileSelectorText}>
              {selectedFile ? 'File Selected' : 'Select Image'}
            </Text>
          </TouchableOpacity>

          <Input
            label="Emoticon Name"
            value={name}
            onChangeText={setName}
            placeholder="Enter emoticon name"
            maxLength={50}
          />

          <Input
            label="Tags (comma separated)"
            value={tags}
            onChangeText={setTags}
            placeholder="e.g., happy, smile, joy"
            multiline
          />

          <TouchableOpacity
            style={styles.publicToggle}
            onPress={() => setIsPublic(!isPublic)}>
            <Text style={styles.publicToggleLabel}>Make Public</Text>
            <View style={[styles.checkbox, isPublic && styles.checkboxChecked]}>
              {isPublic && <Text style={styles.checkmark}>✓</Text>}
            </View>
          </TouchableOpacity>

          <Button
            title="Upload Emoticon"
            onPress={handleUpload}
            loading={isLoading}
            fullWidth
            style={styles.uploadButton}
          />
        </View>
      </ScrollView>
    </SafeArea>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightColors.background,
  },
  form: {
    padding: spacing.xl,
  },
  fileSelector: {
    height: 150,
    backgroundColor: lightColors.backgroundSecondary,
    borderRadius: borderRadius.base,
    borderWidth: 2,
    borderColor: lightColors.border,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  fileSelectorText: {
    fontSize: fontSize.base,
    color: lightColors.textSecondary,
  },
  publicToggle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    marginBottom: spacing.xl,
  },
  publicToggleLabel: {
    fontSize: fontSize.base,
    color: lightColors.text,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: lightColors.border,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: lightColors.primary,
    borderColor: lightColors.primary,
  },
  checkmark: {
    fontSize: fontSize.base,
    color: lightColors.text,
  },
  uploadButton: {
    marginTop: spacing.lg,
  },
});

export default UploadEmoticonScreen;
