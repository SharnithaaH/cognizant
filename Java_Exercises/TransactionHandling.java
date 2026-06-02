package Java_Exercises;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;

public class TransactionHandling {

    static Connection getConnection() throws Exception {
        return DriverManager.getConnection(
            "jdbc:mysql://localhost:3306/bank", "root", "yourpassword");
    }

    static void transfer(int fromId, int toId, double amount) {
        Connection conn = null;
        try {
            conn = getConnection();
            conn.setAutoCommit(false); // Start transaction

            // Debit
            PreparedStatement debit = conn.prepareStatement(
                "UPDATE accounts SET balance = balance - ? WHERE id = ?");
            debit.setDouble(1, amount);
            debit.setInt(2, fromId);
            debit.executeUpdate();

            // Credit
            PreparedStatement credit = conn.prepareStatement(
                "UPDATE accounts SET balance = balance + ? WHERE id = ?");
            credit.setDouble(1, amount);
            credit.setInt(2, toId);
            credit.executeUpdate();

            conn.commit(); // Both succeeded
            System.out.println("Transfer of " + amount + " successful!");

        } catch (Exception e) {
            try {
                if (conn != null) conn.rollback(); // Rollback on error
                System.out.println("Transaction failed. Rolled back.");
            } catch (Exception ex) {
                ex.printStackTrace();
            }
        } finally {
            try {
                if (conn != null) conn.close();
            } catch (Exception e) {}
        }
    }

    public static void main(String[] args) {
        transfer(1, 2, 500.00);
    }
}