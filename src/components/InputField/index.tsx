import { TextInput } from "react-native";
import { styles } from './style';

type InputFieldProps = {
    placeholder: string;
    secureTextEntry?: boolean;
    value: string;
    onChangeText: (texto: string) => void;
};

export const InputField = ({ placeholder, secureTextEntry, value, onChangeText }: InputFieldProps ) => {
    return (
        <TextInput
            style={styles.input}
            placeholder={placeholder}
            placeholderTextColor="#678"
            secureTextEntry={secureTextEntry}
            value={value}
            onChangeText={onChangeText}
        />
    );
};