package com.poc.clientesia.clients.api;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.equalTo;
import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.matchesPattern;
import static org.hamcrest.Matchers.nullValue;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.Map;

import org.junit.jupiter.api.Test;

import io.quarkus.test.junit.QuarkusTest;
import io.restassured.http.ContentType;

@QuarkusTest
class ClientCreateTest extends ClientFunctionTestSupport {
    @Test
    void createsClientWithGeneratedUuidAndOptionalEmail() {
        given()
                .contentType(ContentType.JSON)
                .body(Map.of("name", "Ana Souza", "email", "ana@example.test"))
                .when()
                .post("/createClient")
                .then()
                .statusCode(200)
                .body("id", matchesPattern(
                        "[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}"))
                .body("name", equalTo("Ana Souza"))
                .body("email", equalTo("ana@example.test"));
    }

    @Test
    void acceptsMissingAndRepeatedEmails() {
        given()
                .contentType(ContentType.JSON)
                .body(Map.of("name", "Sem email"))
                .when()
                .post("/createClient")
                .then()
                .statusCode(200)
                .body("email", nullValue());

        given()
                .contentType(ContentType.JSON)
                .body(Map.of("name", "Primeiro", "email", "same@example.test"))
                .post("/createClient")
                .then()
                .statusCode(200);
        given()
                .contentType(ContentType.JSON)
                .body(Map.of("name", "Segundo", "email", "same@example.test"))
                .post("/createClient")
                .then()
                .statusCode(200);

        given()
                .when()
                .get("/listClients")
                .then()
                .statusCode(200)
                .body("$", hasSize(3));
    }

    @Test
    void rejectsBlankNameWithoutPersistingClient() {
        int missingNameStatus = given()
                .contentType(ContentType.JSON)
                .body(Map.of())
                .when()
                .post("/createClient")
                .statusCode();
        int blankNameStatus = given()
                .contentType(ContentType.JSON)
                .body(Map.of("name", "   "))
                .when()
                .post("/createClient")
                .statusCode();

        assertTrue(missingNameStatus >= 400, "A missing name must fail instead of returning success");
        assertTrue(blankNameStatus >= 400, "A blank name must fail instead of returning success");
        given()
                .when()
                .get("/listClients")
                .then()
                .statusCode(200)
                .body("$", hasSize(0));
    }
}
