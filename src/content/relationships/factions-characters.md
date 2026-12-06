---
id: factions-characters
title: "Factions & Characters"
type: "relationship-group"
nodes:
  - id: "trailblazer"
    label: "Trailblazer"
    type: "character"
    image: "/characters/trailblazer-stelle.svg"
  - id: "himeko"
    label: "Himeko"
    type: "character"
    image: "/characters/himeko.svg"
  - id: "kafka"
    label: "Kafka"
    type: "character"
    image: "/characters/kafka.svg"
  - id: "silver-sword"
    label: "Silver Sword"
    type: "faction"
    image: "/factions/silver-sword.png"
  - id: "stellaron-hunters"
    label: "Stellaron Hunters"
    type: "faction"
    image: "/factions/stellaron-hunters.png"
  - id: "stellaron"
    label: "Stellaron"
    type: "faction"
    image: "/factions/stellaron.png"
  - id: "crown-prince"
    label: "Crown Prince"
    type: "character"
    image: "/characters/bronya.svg"
edges:
  - source: "trailblazer"
    target: "silver-sword"
    strength: 1.0
    relationship: "Leader"
    description: "Trailblazer leads the Astral Express under Silver Sword's guidance."
  - source: "himeko"
    target: "silver-sword"
    strength: 0.9
    relationship: "Navigator"
    description: "Himeko serves as the Navigator of the Astral Express."
  - source: "kafka"
    target: "stellaron-hunters"
    strength: 0.8
    relationship: "Member"
    description: "Kafka is a key member of the Stellaron Hunters."
  - source: "kafka"
    target: "trailblazer"
    strength: 0.7
    relationship: "Mentor"
    description: "Kafka guides the Trailblazer through the universe."
  - source: "trailblazer"
    target: "stellaron-hunters"
    strength: 0.6
    relationship: "Alliance"
    description: "Trailblazer operates within the Stellaron Hunters' goals."
  - source: "stellaron"
    target: "stellaron-hunters"
    strength: 0.5
    relationship: "Subject"
    description: "The Stellaron Hunters manipulate Stellaron for their purposes."
---
canonical: false
tags:
  - characters
  - factions