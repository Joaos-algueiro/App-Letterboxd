import { Image } from "react-native";
import { styles } from './style';

type MovieCardProps = {
    poster: string;
};

export const MovieCard = ({ poster }: MovieCardProps) => {
    return (
        <Image source={{ uri: poster }} style={styles.poster} />
    );
};