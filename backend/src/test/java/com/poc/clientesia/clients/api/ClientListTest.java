package com.poc.clientesia.clients.api;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.equalTo;
import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.hasItems;

import java.util.Map;

import org.junit.jupiter.api.Test;

import io.quarkus.test.junit.QuarkusTest;
import io.restassured.http.ContentType;

@QuarkusTest
class ClientListTest extends ClientFunctionTestSupport {
    @Test
    void returnsEmptyArrayWhenThereAreNoClients() {
        given()
                .when()
                .get("/listClients")
                .then()
                .statusCode(200)
                .body("$", hasSize(0));
    }

    @Test
    void listsPersistedClientsWithOptionalEmail() {
        given()
                .contentType(ContentType.JSON)
                .body(Map.of("name", "Ana Souza", "email", "ana@example.test"))
                .post("/createClient")
                .then()
                .statusCode(200);
        given()
                .contentType(ContentType.JSON)
                .body(Map.of("name", "Sem email"))
                .post("/createClient")
                .then()
                .statusCode(200);

        given()
                .when()
                .get("/listClients")
                .then()
                .statusCode(200)
                .body("$", hasSize(2))
                .body("name", hasItems("Ana Souza", "Sem email"))
                .body("find { it.name == 'Ana Souza' }.email", equalTo("ana@example.test"));
    }
}
