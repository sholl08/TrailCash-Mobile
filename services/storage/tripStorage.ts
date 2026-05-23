import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  getTransactions,
  saveTransactions,
} from "./transactionStorage";

const STORAGE_KEY = "@trips";

export const getTrips = async () => {
  try {
    const data = await AsyncStorage.getItem(
      STORAGE_KEY
    );

    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log(error);

    return [];
  }
};

export const saveTrips = async (
  trips: any[]
) => {
  try {
    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(trips)
    );
  } catch (error) {
    console.log(error);
  }
};

export const addTrip = async (
  trip: any
) => {
  try {
    const existingTrips =
      await getTrips();

    const updatedTrips = [
      ...existingTrips,
      trip,
    ];

    await saveTrips(updatedTrips);
  } catch (error) {
    console.log(error);
  }
};

export const deleteTrip = async (
  id: string
) => {
  try {
    // DELETE TRIP

    const trips = await getTrips();

    const filteredTrips = trips.filter(
      (item: any) => item.id !== id
    );

    await saveTrips(filteredTrips);

    // DELETE RELATED TRANSACTIONS

    const transactions =
      await getTransactions();

    const filteredTransactions =
      transactions.filter(
        (item: any) =>
          item.tripId !== id
      );

    await saveTransactions(
      filteredTransactions
    );
  } catch (error) {
    console.log(error);
  }
};