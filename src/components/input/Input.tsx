import { Controller } from "react-hook-form";
import {
    KeyboardTypeOptions,
    ReturnKeyTypeOptions,
    TextInput,
    TextInputProps,
} from "react-native";

type InputProps = {
    name: string;
    control: any;
    placeholder?: string;
    rules?: object;
    error?: string;
    KeyboardType: KeyboardTypeOptions;
    secureTextEntry?: boolean;
    onFocus?: () => void;
    blur?: () => void;
    className: string;
    returnKeyType?: ReturnKeyTypeOptions;
    autoCapitalize?: TextInputProps["autoCapitalize"];
    autoCorrect?: boolean;
    textContentType?: TextInputProps["textContentType"];
    onSubmitEditing?: TextInputProps["onSubmitEditing"];
    editable?: boolean;
    accessibilityLabel?: string;
    maxLength?: number;
};

export const Input = ({
    placeholder,
    className,
    KeyboardType,
    control,
    name,
    rules,
    secureTextEntry,
    onFocus,
    blur,
    returnKeyType,
    autoCapitalize,
    autoCorrect,
    textContentType,
    onSubmitEditing,
    editable,
    accessibilityLabel,
    maxLength,
}: InputProps) => (
    <Controller
        control={control}
        name={name}
        rules={rules}
        render={({ field: { onBlur: fieldOnBlur, onChange, value } }) => (
            <TextInput
                className={className}
                placeholder={placeholder}
                onBlur={() => {
                    fieldOnBlur();
                    blur?.();
                }}
                onChangeText={onChange}
                value={value ?? ""}
                onFocus={onFocus}
                keyboardType={KeyboardType}
                secureTextEntry={secureTextEntry}
                returnKeyType={returnKeyType}
                autoCapitalize={autoCapitalize}
                autoCorrect={autoCorrect}
                textContentType={textContentType}
                onSubmitEditing={onSubmitEditing}
                editable={editable}
                accessibilityLabel={accessibilityLabel ?? placeholder ?? name}
                maxLength={maxLength}
            />
        )}
    />
);
