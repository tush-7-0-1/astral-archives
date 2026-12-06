---
id: aeons-worlds
title: "Aeons & Worlds"
type: "relationship-group"
nodes:
  - id: "yaoshi"
    label: "Yaoshi"
    type: "aeon"
    image: "/aeons/yaoshi.png"
  - id: "lan"
    label: "Lan"
    type: "aeon"
    image: "/aeons/lan.png"
  - id: "ix"
    label: "IX"
    type: "aeon"
    image: "/aeons/ix.png"
  - id: "jarilo-vi"
    label: "Jarilo-VI"
    type: "world"
    image: "/worlds/jarilo-vi.jpg"
  - id: "penacony"
    label: "Penacony"
    type: "world"
    image: "/worlds/penacony.jpg"
  - id: "xianzhou-luofu"
    label: "Xianzhou Luofu"
    type: "world"
    image: "/worlds/xianzhou-luofu.jpg"
  - id: "herta-space-station"
    label: "Herta Space Station"
    type: "world"
    image: "/worlds/herta-space-station.jpg"
edges:
  - source: "lan"
    target: "jarilo-vi"
    strength: 0.8
    relationship: "Influences"
    description: "Lan's Destruction has influenced Jarilo-VI's frozen state."
  - source: "yaoshi"
    target: "xianzhou-luofu"
    strength: 0.7
    relationship: "Created"
    description: "Yaoshi's watchmakers created the Xianzhou Luofu's immortals."
  - source: "ix"
    target: "penacony"
    strength: 0.6
    relationship: "Corrupts"
    description: "IX's nihilism could corrupt Penacony's dreamscape."
  - source: "yaoshi"
    target: "jarilo-vi"
    strength: 0.5
    relationship: "Protects"
    description: "Yaoshi's Abundance sustains Jarilo-VI's ecosystem."
---
canonical: false
tags:
  - aeons
  - worlds