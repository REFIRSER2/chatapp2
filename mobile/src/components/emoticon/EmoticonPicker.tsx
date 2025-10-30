import React from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Text,
} from 'react-native';
import { Emoticon } from '@/types';
import EmoticonItem from './EmoticonItem';
import { lightColors } from '@/theme/colors';
import { spacing, borderRadius } from '@/theme/spacing';
import { fontSize, fontWeight } from '@/theme/typography';

interface EmoticonPickerProps {
  emoticons: Emoticon[];
  onSelect: (emoticon: Emoticon) => void;
  categories?: string[];
  selectedCategory?: string;
  onCategoryChange?: (category: string) => void;
}

const EmoticonPicker: React.FC<EmoticonPickerProps> = ({
  emoticons,
  onSelect,
  categories = [],
  selectedCategory,
  onCategoryChange,
}) => {
  const renderEmoticon = ({ item }: { item: Emoticon }) => (
    <EmoticonItem emoticon={item} onPress={() => onSelect(item)} />
  );

  const renderCategory = ({ item }: { item: string }) => (
    <TouchableOpacity
      style={[
        styles.categoryButton,
        selectedCategory === item && styles.categoryButtonActive,
      ]}
      onPress={() => onCategoryChange?.(item)}>
      <Text
        style={[
          styles.categoryText,
          selectedCategory === item && styles.categoryTextActive,
        ]}>
        {item}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {categories.length > 0 && (
        <FlatList
          horizontal
          data={categories}
          renderItem={renderCategory}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
        />
      )}

      <FlatList
        data={emoticons}
        renderItem={renderEmoticon}
        keyExtractor={(item) => item.id}
        numColumns={4}
        contentContainerStyle={styles.emoticonsContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: lightColors.background,
    borderTopLeftRadius: borderRadius.lg,
    borderTopRightRadius: borderRadius.lg,
    maxHeight: 300,
  },
  categoriesContainer: {
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: lightColors.border,
  },
  categoryButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    marginRight: spacing.sm,
    borderRadius: borderRadius.base,
    backgroundColor: lightColors.backgroundSecondary,
  },
  categoryButtonActive: {
    backgroundColor: lightColors.primary,
  },
  categoryText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    color: lightColors.textSecondary,
  },
  categoryTextActive: {
    color: lightColors.text,
  },
  emoticonsContainer: {
    padding: spacing.base,
  },
});

export default EmoticonPicker;
