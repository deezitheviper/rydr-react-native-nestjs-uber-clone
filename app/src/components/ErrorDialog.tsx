import { Ionicons } from "@expo/vector-icons";
import { Modal, Pressable, Text, View } from "react-native";

type ErrorDialogProps = {
  visible: boolean;
  title?: string;
  message: string;
  buttonText?: string;
  onClose: () => void;
};

const ErrorDialog = ({
  visible,
  title = "Something went wrong",
  message,
  buttonText = "Try again",
  onClose,
}: ErrorDialogProps) => (
  <Modal
    animationType="fade"
    transparent
    visible={visible}
    statusBarTranslucent
    navigationBarTranslucent
    onRequestClose={onClose}
  >
    <View className="flex-1 items-center justify-center bg-black/60 px-6">
      <Pressable
        accessibilityLabel="Close error dialog"
        accessibilityRole="button"
        className="absolute inset-0"
        onPress={onClose}
      />

      <View
        accessibilityLiveRegion="assertive"
        accessibilityRole="alert"
        className="w-full max-w-sm rounded-3xl bg-white px-6 pb-6 pt-7 shadow-xl"
      >
        <View className="mb-5 h-16 w-16 items-center justify-center self-center rounded-full bg-danger-100">
          <Ionicons name="alert-circle" size={34} color="#E53E3E" />
        </View>

        <Text className="text-center text-xl font-JakartaBold text-secondary-900">
          {title}
        </Text>
        <Text className="mt-3 text-center text-base leading-6 font-Jakarta text-secondary-700">
          {message}
        </Text>

        <Pressable
          accessibilityRole="button"
          className="mt-7 items-center rounded-full bg-danger-600 px-5 py-4 active:bg-danger-700"
          onPress={onClose}
        >
          <Text className="text-base font-JakartaBold text-white">
            {buttonText}
          </Text>
        </Pressable>
      </View>
    </View>
  </Modal>
);

export default ErrorDialog;
