import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { EmoticonStackParamList } from '@/navigation/types';
import { useAppDispatch, useAppSelector } from '@/store';
import { fetchPacks } from '@/store/slices/emoticonSlice';
import { SafeArea, LoadingSpinner } from '@/components/common';
import FastImage from 'react-native-fast-image';
import { EmoticonPack } from '@/types';
import { lightColors } from '@/theme/colors';
import { spacing, borderRadius } from '@/theme/spacing';
import { fontSize, fontWeight } from '@/theme/typography';

type Props = StackScreenProps<EmoticonStackParamList, 'EmoticonCloud'>;

const EmoticonCloudScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { packs, isLoading } = useAppSelector((state) => state.emoticon);
  const packList = Object.values(packs);

  useEffect(() => {
    dispatch(fetchPacks());
  }, [dispatch]);

  const renderPackItem = ({ item }: { item: EmoticonPack }) => (
    <TouchableOpacity
      style={styles.packItem}
      onPress={() => navigation.navigate('EmoticonPackDetail', { packId: item.id })}>
      <FastImage
        source={{ uri: item.coverImage }}
        style={styles.packCover}
        resizeMode={FastImage.resizeMode.cover}
      />
      <View style={styles.packInfo}>
        <Text style={styles.packName}>{item.name}</Text>
        <Text style={styles.packAuthor}>by {item.author}</Text>
        <View style={styles.packStats}>
          <Text style={styles.packDownloads}>{item.downloadCount} downloads</Text>
          <Text style={styles.packRating}>⭐ {item.rating.toFixed(1)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  if (isLoading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <SafeArea>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Emoticon Cloud</Text>
          <TouchableOpacity
            style={styles.uploadButton}
            onPress={() => navigation.navigate('UploadEmoticon')}>
            <Text style={styles.uploadButtonText}>Upload</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={packList}
          renderItem={renderPackItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
        />
      </View>
    </SafeArea>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightColors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.base,
    borderBottomWidth: 1,
    borderBottomColor: lightColors.border,
  },
  title: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: lightColors.text,
  },
  uploadButton: {
    backgroundColor: lightColors.primary,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.base,
  },
  uploadButtonText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: lightColors.text,
  },
  listContent: {
    padding: spacing.base,
  },
  packItem: {
    flexDirection: 'row',
    backgroundColor: lightColors.backgroundSecondary,
    borderRadius: borderRadius.base,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  packCover: {
    width: 80,
    height: 80,
    borderRadius: borderRadius.base,
    marginRight: spacing.md,
  },
  packInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  packName: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
    color: lightColors.text,
  },
  packAuthor: {
    fontSize: fontSize.sm,
    color: lightColors.textSecondary,
  },
  packStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  packDownloads: {
    fontSize: fontSize.sm,
    color: lightColors.textSecondary,
  },
  packRating: {
    fontSize: fontSize.sm,
    color: lightColors.textSecondary,
  },
});

export default EmoticonCloudScreen;
