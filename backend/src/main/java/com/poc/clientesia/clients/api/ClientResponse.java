package com.poc.clientesia.clients.api;

import java.util.UUID;

import com.poc.clientesia.clients.domain.Client;

public class ClientResponse {
    public UUID id;
    public String name;
    public String email;

    public ClientResponse() {
    }

    public ClientResponse(UUID id, String name, String email) {
        this.id = id;
        this.name = name;
        this.email = email;
    }

    public static ClientResponse from(Client client) {
        return new ClientResponse(client.getId(), client.getName(), client.getEmail());
    }
}
