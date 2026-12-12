---
title: "Échange en anneau avec MPI"
summary: "Projet HPC à CUHK Shenzhen. Comparaison des communications bloquantes et non bloquantes de MPI, mesurées sur un vrai cluster Slurm et analysées avec le modèle de coût alpha-bêta."
univers: dev
date: 2026-12-07
tags: [hpc, mpi, c, slurm]
title_en: "Ring exchange with MPI"
summary_en: "HPC project at CUHK Shenzhen. Comparing blocking and non-blocking MPI communication, measured on a real Slurm cluster and analysed with the alpha-beta cost model."
body_en: |-
  Each rank of an MPI job exchanges *m* bytes with its two neighbours in a ring. Two implementations are compared:

  - **A**: MPI_Send / MPI_Recv, with even/odd ordering to avoid deadlock;
  - **B**: MPI_Isend / MPI_Irecv then MPI_Waitall.

  The measurements vary the number of ranks (2 to 32), the message size (1 B to 4 MiB), the number of nodes and rank placement, on dual-Xeon nodes connected by 100 Gb/s InfiniBand. The report also covers the issues met when going from theory to a real cluster.

  Project for the CSC4107 High Performance Computing course, autumn 2026.
---
Chaque rang d'un job MPI échange *m* octets avec ses deux voisins dans un anneau. Deux implémentations sont comparées :

- **A** : MPI_Send / MPI_Recv, avec un ordre pair/impair pour éviter l'interblocage ;
- **B** : MPI_Isend / MPI_Irecv puis MPI_Waitall.

Les mesures font varier le nombre de rangs (2 à 32), la taille des messages (1 o à 4 Mio), le nombre de nœuds et le placement des rangs, sur des nœuds bi-Xeon reliés en InfiniBand 100 Gb/s. Le rapport détaille aussi les problèmes rencontrés en passant de la théorie à un vrai cluster.

Projet du cours CSC4107 High Performance Computing, automne 2026.
