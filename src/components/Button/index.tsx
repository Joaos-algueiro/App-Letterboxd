import { TouchableOpacity, Text } from "react-native";
import { styles } from './style';

type ButtonProps = {
    texto: string;
    onPress?: () => void;
    verde?: boolean;
};

export const Button = ({ texto, onPress, verde }: ButtonProps) => {
    return (
        <TouchableOpacity style={verde ? styles.botaoVerde : styles.botaoCinza} onPress={onPress}>
            <Text style={verde ? styles.textoBotaoGo : styles.textoBotao}>{texto}</Text>
        </TouchableOpacity>
    );
};