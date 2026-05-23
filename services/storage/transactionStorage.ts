import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  getTrips,
  saveTrips,
} from "./tripStorage";

const STORAGE_KEY = "@transactions";

export const getTransactions = async () => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);

    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log(error);
    return [];
  }
};

export const saveTransactions = async (
  transactions: any[]
) => {
  try {
    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(transactions)
    );
  } catch (error) {
    console.log(error);
  }
};

export const addTransaction = async (
  transaction: any
) => {
  try {
    // GET TRANSACTIONS

    const existingTransactions =
      await getTransactions();

    // ADD NEW TRANSACTION

    const updatedTransactions = [
      ...existingTransactions,
      transaction,
    ];

    // SAVE TRANSACTIONS

    await saveTransactions(
      updatedTransactions
    );

    // UPDATE TOTAL TRIP

    const trips = await getTrips();

    const updatedTrips = trips.map(
      (trip: any) => {
        if (
          trip.id === transaction.tripId
        ) {
          return {
            ...trip,
            totalExpense:
              (trip.totalExpense || 0) +
              transaction.amount,
          };
        }

        return trip;
      }
    );

    // SAVE TRIPS

    await saveTrips(updatedTrips);
  } catch (error) {
    console.log(error);
  }
};

export const deleteTransaction = async (
  id: string
) => {
  try {
    const transactions =
      await getTransactions();

    // FIND TRANSACTION

    const transactionToDelete =
      transactions.find(
        (item: any) => item.id === id
      );

    // REMOVE TRANSACTION

    const filteredTransactions =
      transactions.filter(
        (item: any) => item.id !== id
      );

    // SAVE UPDATED TRANSACTIONS

    await saveTransactions(
      filteredTransactions
    );

    // UPDATE TRIP TOTAL

    if (transactionToDelete) {
      const trips = await getTrips();

      const updatedTrips = trips.map(
        (trip: any) => {
          if (
            trip.id ===
            transactionToDelete.tripId
          ) {
            return {
              ...trip,
              totalExpense:
                (trip.totalExpense || 0) -
                transactionToDelete.amount,
            };
          }

          return trip;
        }
      );

      await saveTrips(updatedTrips);
    }
  } catch (error) {
    console.log(error);
  }
};

export const updateTransaction = async (
  updatedTransaction: any
) => {
  try {
    const transactions =
      await getTransactions();

    // GET OLD TRANSACTION

    const oldTransaction =
      transactions.find(
        (item: any) =>
          item.id === updatedTransaction.id
      );

    // UPDATE TRANSACTION ARRAY

    const updatedTransactions =
      transactions.map((item: any) => {
        if (
          item.id === updatedTransaction.id
        ) {
          return updatedTransaction;
        }

        return item;
      });

    // SAVE TRANSACTIONS

    await saveTransactions(
      updatedTransactions
    );

    // UPDATE TRIP TOTAL

    if (oldTransaction) {
      const difference =
        updatedTransaction.amount -
        oldTransaction.amount;

      const trips = await getTrips();

      const updatedTrips = trips.map(
        (trip: any) => {
          if (
            trip.id ===
            updatedTransaction.tripId
          ) {
            return {
              ...trip,
              totalExpense:
                (trip.totalExpense || 0) +
                difference,
            };
          }

          return trip;
        }
      );

      await saveTrips(updatedTrips);
    }
  } catch (error) {
    console.log(error);
  }
};