package com.poc.clientesia.clients.domain;

import java.util.List;
import java.util.UUID;

import com.poc.clientesia.clients.persistence.ClientRepository;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.transaction.Transactional;

@ApplicationScoped
public class ClientService {
    @Inject
    ClientRepository repository;

    @Transactional
    public Client createClient(String name, String email) {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("Client name must not be blank");
        }

        String normalizedEmail = email == null || email.isBlank() ? null : email;
        Client client = new Client(UUID.randomUUID(), name.trim(), normalizedEmail);
        repository.persist(client);
        return client;
    }

    public List<Client> listClients() {
        return repository.listAll();
    }
}
