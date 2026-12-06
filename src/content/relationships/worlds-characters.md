---
id: worlds-characters
title: "Worlds & Characters"
type: "relationship-group"
nodes:
  - id: "trailblazer"
    label: "Trailblazer"
    type: "character"
    image: "/characters/trailblazer-stelle.svg"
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
  - id: "dan-heng"
    label: "Dan Heng"
    type: "character"
    image: "/characters/dan-heng.svg"
  - id: "firefly"
    label: "Firefly"
    type: "character"
    image: "/characters/firefly.svg"
  - id: "kiana"
    label: "Kiana"
    type: "character"
    image: "/characters/kiana.svg"
edges:
  - source: "trailblazer"
    target: "jarilo-vi"
    strength: 0.9
    relationship: "Origin"
    description: "Trailblazer's journey begins on Jarilo-VI under Belobog's protection."
  - source: "trailblazer"
    target: "penacony"
    strength: 0.8
    relationship: "Destination"
    description: "Penacony is a key location in the Trailblazer's journey."
  - source: "dan-heng"
    target: "xianzhou-luofu"
    strength: 0.9
    relationship: "Native"
    description: "Dan Heng originates from and serves Xianzhou Luofu."
  - source: "firefly"
    target: "penacony"
    strength: 0.7
    relationship: "Affiliated"
    description: "Firefly's story unfolds in Penacony."
  - source: "trailblazer"
    target: "xianzhou-luofu"
    strength: 0.6
    relationship: "Connection"
    description: "Trailblazer has connections with Xianzhou Luofu."
  - source: "dan-heng"
    target: "trailblazer"
    strength: 0.5
    relationship: "Alliance"
    description: "Dan Heng joins the Trailblazer's cause."
---
canonical: false
tags:
  - characters
  - worlds