---
title: "Unreal Engine MCP Toolkit"
summary: "Piloter l'éditeur Unreal Engine depuis un assistant IA via le Model Context Protocol. Un plugin C++ pour l'éditeur et un serveur MCP en Python, avec une manipulation poussée des graphes Blueprint."
univers: jeu
date: 2026-07-17
tags: [unreal engine, c++, python, mcp]
repo: https://github.com/eliestroun14/unreal-engine-mcp-toolkit
summary_en: "Driving the Unreal Engine editor from an AI assistant through the Model Context Protocol. A C++ editor plugin and a Python MCP server, with in-depth Blueprint graph editing."
body_en: |-
  An MCP client can spawn and configure actors, create Blueprints and wire their graphs node by node (casts, branches, sequences, variables), read and write Data Assets, or build UMG widgets.

  Two components:

  - **UnrealMCP**, a C++ editor plugin that starts a TCP server inside the editor and runs commands against the engine APIs;
  - **a Python MCP server** (FastMCP) that bridges the client and the plugin.

  Experimental project, mostly tested on Unreal Engine 5.5 to 5.7 on Windows.
---
Un client MCP peut faire apparaître et configurer des acteurs, créer des Blueprints et câbler leurs graphes nœud par nœud (casts, branches, séquences, variables), lire et écrire des Data Assets, ou construire des widgets UMG.

Deux composants :

- **UnrealMCP**, un plugin éditeur en C++ qui lance un serveur TCP dans l'éditeur et exécute les commandes sur les API du moteur ;
- **un serveur MCP en Python** (FastMCP) qui fait le pont entre le client et le plugin.

Projet expérimental, testé surtout sur Unreal Engine 5.5 à 5.7 sous Windows.
