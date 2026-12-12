---
title: "R-Type"
summary: "Un moteur de jeu C++ écrit de zéro avec une architecture ECS, et un shoot'em up multijoueur en réseau jusqu'à cinq joueurs."
univers: jeu
date: 2025-11-17
tags: [c++, ecs, réseau, sfml]
repo: https://github.com/eliestroun14/R-Type
summary_en: "A C++ game engine written from scratch with an ECS architecture, and a networked multiplayer shoot'em up for up to five players."
body_en: |-
  Key points:

  - **Entity Component System** architecture for decoupled, extensible game logic;
  - **client-server** model over UDP with Asio, up to five players in the same game;
  - cross-platform Linux and Windows, CMake build with CPM;
  - multithreaded logging with spdlog and automated tests with Google Test.
---
Points clés :

- architecture **Entity Component System** pour une logique de jeu découplée et extensible ;
- modèle **client-serveur** en UDP avec Asio, jusqu'à cinq joueurs dans la même partie ;
- multiplateforme Linux et Windows, build CMake avec CPM ;
- logs multithreadés avec spdlog et tests automatisés avec Google Test.
