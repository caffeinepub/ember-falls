import Map "mo:core/Map";
import List "mo:core/List";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Nat "mo:core/Nat";

actor {
  type Registration = {
    name : Text;
    email : Text;
  };

  type Player = {
    name : Text;
    score : Nat;
    rank : Nat;
    kills : Nat;
  };

  type Character = {
    name : Text;
    role : Text;
    bio : Text;
    ability : Text;
  };

  type Feature = {
    title : Text;
    description : Text;
  };

  module Player {
    public func compare(player1 : Player, player2 : Player) : Order.Order {
      Nat.compare(player1.rank, player2.rank);
    };
  };

  let registrations = Map.empty<Text, Registration>();

  let features = List.fromArray<Feature>([
    { title = "Dynamic Shrinking Arena"; description = "Stay within the safe zone as the arena shrinks over time." },
    { title = "Varied Weapon Arsenal"; description = "Find and use a range of weapons from sniper rifles to grenades." },
    { title = "Team Play & Solo Mode"; description = "Choose to play solo or team up with friends for co-op action." },
    { title = "Upgradeable Abilities"; description = "Upgrade your character's abilities for strategic advantages." },
  ]);

  let characters = List.fromArray<Character>([
    {
      name = "Rex the Raider";
      role = "Assault Specialist";
      bio = "Former soldier turned mercenary, master of close-quarters combat.";
      ability = "Adrenaline Boost - Increased speed and damage output.";
    },
    {
      name = "Nova";
      role = "Stealth Operative";
      bio = "Ex-intelligence agent, expert in stealth and long-range sniping.";
      ability = "Cloaking Field - Temporary invisibility for strategic positioning.";
    },
    {
      name = "Blaze";
      role = "Demolition Expert";
      bio = "Renowned explosives expert with a knack for creative destruction.";
      ability = "Explosive Barrage - Launch a series of explosive projectiles.";
    },
  ]);

  let players = List.fromArray<Player>([
    { name = "Shadow"; score = 2500; rank = 1; kills = 150 },
    { name = "BlazeKing"; score = 2300; rank = 2; kills = 140 },
    { name = "Raven"; score = 2200; rank = 3; kills = 130 },
    { name = "Storm"; score = 2100; rank = 4; kills = 125 },
    { name = "Tiger"; score = 2000; rank = 5; kills = 120 },
    { name = "Viper"; score = 1900; rank = 6; kills = 115 },
    { name = "Falcon"; score = 1800; rank = 7; kills = 110 },
    { name = "Wraith"; score = 1700; rank = 8; kills = 105 },
    { name = "Phoenix"; score = 1600; rank = 9; kills = 100 },
    { name = "Wolf"; score = 1500; rank = 10; kills = 95 },
  ]);

  public shared ({ caller }) func preRegister(name : Text, email : Text) : async () {
    if (registrations.containsKey(email)) { Runtime.trap("This email is already registered.") };
    registrations.add(email, { name; email });
  };

  public query ({ caller }) func getTotalRegistrations() : async Nat {
    registrations.size();
  };

  public query ({ caller }) func getRegistrations() : async [Registration] {
    registrations.values().toArray();
  };

  public query ({ caller }) func getTopPlayers(count : Nat) : async [Player] {
    players.sliceToArray(0, count);
  };

  public query ({ caller }) func getFeatures() : async [Feature] {
    features.toArray();
  };

  public query ({ caller }) func getCharacters() : async [Character] {
    characters.toArray();
  };
};
