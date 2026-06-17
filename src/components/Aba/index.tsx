import { Text } from "react-native";
import { styles } from './style';

type AbaProps = {
    texto: string;
    ativa?: boolean;
};

export const Aba = ({ texto, ativa }: AbaProps) => {
    return (
        <Text style={ativa ? styles.abaAtiva : styles.aba}>
            {texto}
        </Text>
    );
};