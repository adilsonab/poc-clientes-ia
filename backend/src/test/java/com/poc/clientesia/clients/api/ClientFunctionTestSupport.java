package com.poc.clientesia.clients.api;

import java.sql.Connection;
import java.sql.SQLException;
import java.sql.Statement;

import org.junit.jupiter.api.BeforeEach;

import io.agroal.api.AgroalDataSource;
import jakarta.inject.Inject;

abstract class ClientFunctionTestSupport {
    @Inject
    AgroalDataSource dataSource;

    @BeforeEach
    void clearClients() throws SQLException {
        try (Connection connection = dataSource.getConnection();
                Statement statement = connection.createStatement()) {
            statement.executeUpdate("DELETE FROM clients");
        }
    }
}
