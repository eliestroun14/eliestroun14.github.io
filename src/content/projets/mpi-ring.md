---
title: "Échange en anneau avec MPI"
summary: "Projet HPC à CUHK Shenzhen. Comparaison des communications bloquantes et non bloquantes de MPI, mesurées sur un vrai cluster Slurm et analysées avec le modèle de coût alpha-bêta."
univers: dev
date: 2026-12-07
tags: [hpc, mpi, c, slurm]
---
Chaque rang d'un job MPI échange *m* octets avec ses deux voisins dans un anneau. Deux implémentations sont comparées :

- **A** : MPI_Send / MPI_Recv, avec un ordre pair/impair pour éviter l'interblocage ;
- **B** : MPI_Isend / MPI_Irecv puis MPI_Waitall.

Les mesures font varier le nombre de rangs (2 à 32), la taille des messages (1 o à 4 Mio), le nombre de nœuds et le placement des rangs, sur des nœuds bi-Xeon reliés en InfiniBand 100 Gb/s. Le rapport détaille aussi les problèmes rencontrés en passant de la théorie à un vrai cluster.

Projet du cours CSC4107 High Performance Computing, automne 2026.
