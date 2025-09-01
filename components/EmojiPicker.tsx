import {Modal, View, StyleSheet, Text, Pressable} from "react-native";
import { PropsWithChildren } from "react";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

type Props = PropsWithChildren<{
    isVisible: boolean;
    onClose: () => void;
}>; 
export default function EmojiPicker({ isVisible, onClose, children }: Props) {
    return (
        <View>
        <Modal animationType="slide" transparent={true} visible={isVisible}>
            <View style={styles.modalContent}>
                <View style={styles.titleContent}>
                    <Text style={styles.title}>Choose a sticker</Text>
                    <Pressable onPress={onClose}>
                        <MaterialIcons name="close" size={24} color="#fff" />
                    </Pressable>
                </View>
                {children}
            </View>
        </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    modalContent: {
        position: "absolute",
        height: "25%",
        width: "100%",
        backgroundColor: "#25292e",
        borderTopRightRadius: 18,
        borderTopLeftRadius: 18,
        bottom: 0,
    },
    titleContent: {
        flexDirection: "row",
        justifyContent: "space-between",
        height: '16%',
        paddingHorizontal: 20,
        backgroundColor: "#464C55",
        alignItems: "center",
        borderTopRightRadius: 10,
        borderTopLeftRadius: 10,
    },
    title: {
        color: "#fff",
        fontSize: 16,
    },
});