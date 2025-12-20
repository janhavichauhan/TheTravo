import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Eye, EyeOff } from 'lucide-react-native';
import { COLORS } from '../constants/theme';

const CustomInput = ({
  label,
  placeholder,
  secureTextEntry,
  value,
  onChangeText,
  keyboardType = 'default',
  multiline = false,
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(!secureTextEntry);

  return (
    <View style={styles.container}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <View style={[styles.inputWrapper, multiline && styles.textAreaWrapper]}>
        <TextInput
          style={[styles.input, multiline && styles.textArea]}
          placeholder={placeholder}
          placeholderTextColor={COLORS.textGrey}
          secureTextEntry={secureTextEntry ? !isPasswordVisible : false}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          multiline={multiline}
        />

        {secureTextEntry ? (
          <TouchableOpacity
            onPress={() => setIsPasswordVisible(!isPasswordVisible)}
            style={styles.iconContainer}
          >
            {isPasswordVisible ? (
              <Eye color={COLORS.textGrey} size={20} />
            ) : (
              <EyeOff color={COLORS.textGrey} size={20} />
            )}
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    width: '100%',
  },

  label: {
    color: 'white',
    fontSize: 15,
    fontWeight: '500',
    marginBottom: 8,
  },

  inputWrapper: {
    backgroundColor: COLORS.input,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: 56,
  },

  textAreaWrapper: {
    height: 120,
    alignItems: 'flex-start',
    paddingVertical: 12,
  },

  input: {
    flex: 1,
    color: 'white',
    fontSize: 15,
    height: '100%',
  },

  textArea: {
    textAlignVertical: 'top',
  },

  iconContainer: {
    marginLeft: 10,
  },
});

export default CustomInput;
