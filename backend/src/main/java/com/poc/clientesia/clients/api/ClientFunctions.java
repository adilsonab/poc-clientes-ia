package com.poc.clientesia.clients.api;

import java.util.List;

import com.poc.clientesia.clients.domain.ClientService;

import io.quarkus.funqy.Funq;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;

@ApplicationScoped
public class ClientFunctions {
    @Inject
    ClientService clientService;

    @Funq
    public ClientResponse createClient(CreateClientRequest request) {
        if (request == null) {
            throw new IllegalArgumentException("Client request must not be null");
        }
        return ClientResponse.from(clientService.createClient(request.name, request.email));
    }

    @Funq
    public List<ClientResponse> listClients() {
        return clientService.listClients().stream()
                .map(ClientResponse::from)
                .toList();
    }
}
