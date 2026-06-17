import { ScrollView, Text, FlatList, View } from "react-native"
import { popularThisWeek, newFromFriends, popularWithFriends } from '../../data/filmes'
import { styles } from './style';
import { Ionicons } from '@expo/vector-icons';
import { MovieCard } from "../../components/MovieCard";
import { Aba } from "../../components/Aba";

export const Home = () => {
    return (
        <ScrollView style={styles.container}>
            <View style={styles.headerContainer}>
            <Text style={styles.title}>Letterboxd</Text>
            <View style={styles.abas}>
                <Aba texto="Films" ativa />
                <Aba texto="Reviews" />
                <Aba texto="Lists" />
                <Aba texto="Journal" />
            </View>
            </View>
            <Text style={styles.secaoTitulo}>Popular this week</Text>
            <FlatList
                horizontal
                data={popularThisWeek}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => (
                    <MovieCard poster={item.poster} />
    )}
/>        
            <Text style={styles.secaoTitulo}>New from friends</Text>
            <FlatList
                horizontal
                data={newFromFriends}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => (
                    <MovieCard poster={item.poster} />
    )}
/>
            <Text style={styles.secaoTitulo}>Popular with friends</Text>
            <FlatList
                horizontal
                data={popularWithFriends}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => (
                    <MovieCard poster={item.poster} />
    )}
/>
            <View style={styles.tabBar}>
                <Ionicons name="film-outline" size={26} color="#9ab" />
                <Ionicons name="search-outline" size={26} color="#9ab" />
                <Ionicons name="add-circle-outline" size={32} color="#00e054" />
                <Ionicons name="flash-outline" size={26} color="#9ab" />
                <Ionicons name="person-outline" size={26} color="#9ab" />
            </View>
        </ScrollView>
            
    )
}