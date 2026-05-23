import AsyncStorage from "@react-native-async-storage/async-storage";

const AUTH_KEY = "@isLoggedIn";

export const loginSession = async () => {
  try {
    await AsyncStorage.setItem(
      AUTH_KEY,
      "true"
    );
  } catch (error) {
    console.log(error);
  }
};

export const logoutSession = async () => {
  try {
    await AsyncStorage.removeItem(
      AUTH_KEY
    );
  } catch (error) {
    console.log(error);
  }
};

export const checkLoginSession =
  async () => {
    try {
      const session =
        await AsyncStorage.getItem(
          AUTH_KEY
        );

      return session === "true";
    } catch (error) {
      console.log(error);
      return false;
    }
  };