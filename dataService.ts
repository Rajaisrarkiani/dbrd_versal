
import { supabase } from './supabaseClient';
import { Fighter, Fight } from './types';

export const sampleFighters: Partial<Fighter>[] = [
  {
    Player_id: "f1",
    name: "Jon Jones",
    height: "6' 4\"",
    weight: "205 lbs",
    reach: "84\"",
    stance: "Switch",
    slpm: "4.30",
    "str_acc.": "57%",
    sapm: "2.22",
    str_def: "64%",
    td_avg: "1.85",
    td_acc: "44%",
    td_def: "95%",
    sub_avg: "0.4",
    Striking: 9.5,
    Grappling: "Elite",
    Physical: 9.8,
    Height: 193,
    Weight: 93,
    Reach: "84\"",
    Record: "27-1-0"
  },
  {
    Player_id: "f2",
    name: "Conor McGregor",
    height: "5' 9\"",
    weight: "155 lbs",
    reach: "74\"",
    stance: "Southpaw",
    slpm: "5.32",
    "str_acc.": "49%",
    sapm: "4.66",
    str_def: "54%",
    td_avg: "0.67",
    td_acc: "55%",
    td_def: "66%",
    sub_avg: "0.0",
    Striking: 9.9,
    Grappling: "Standard",
    Physical: 8.5,
    Height: 175,
    Weight: 70,
    Reach: "74\"",
    Record: "22-6-0"
  },
  {
    Player_id: "f3",
    name: "Khabib Nurmagomedov",
    height: "5' 10\"",
    weight: "155 lbs",
    reach: "70\"",
    stance: "Orthodox",
    slpm: "4.10",
    "str_acc.": "48%",
    sapm: "1.75",
    str_def: "65%",
    td_avg: "5.32",
    td_acc: "48%",
    td_def: "84%",
    sub_avg: "0.8",
    Striking: 7.5,
    Grappling: "Elite",
    Physical: 9.5,
    Height: 178,
    Weight: 70,
    Reach: "70\"",
    Record: "29-0-0"
  },
  {
    Player_id: "f4",
    name: "Israel Adesanya",
    height: "6' 4\"",
    weight: "185 lbs",
    reach: "80\"",
    stance: "Switch",
    slpm: "3.93",
    "str_acc.": "49%",
    sapm: "2.90",
    str_def: "56%",
    td_avg: "0.00",
    td_acc: "0%",
    td_def: "77%",
    sub_avg: "0.1",
    Striking: 9.8,
    Grappling: "Standard",
    Physical: 9.0,
    Height: 193,
    Weight: 84,
    Reach: "80\"",
    Record: "24-3-0"
  }
];

export const sampleFights: Partial<Fight>[] = [
  {
    fight_id: 101,
    player_id: "f1",
    fighter_1: "Jon Jones",
    fighter_2: "Ciryl Gane",
    result: "W",
    event: "UFC 285: Jones vs Gane",
    date: "2023-03-04",
    type: "Title Fight",
    round: 1,
    time: "2:04",
    finish: "Submission",
    sLpm: "12",
    atr_acc: "100%",
    td_avg: "1",
    td_acc: "100%"
  },
  {
    fight_id: 102,
    player_id: "f2",
    fighter_1: "Conor McGregor",
    fighter_2: "Dustin Poirier",
    result: "L",
    event: "UFC 264",
    date: "2021-07-10",
    type: "Main Event",
    round: 1,
    time: "5:00",
    finish: "TKO",
    sLpm: "27",
    atr_acc: "45%",
    td_avg: "0",
    td_acc: "0%"
  },
  {
    fight_id: 103,
    player_id: "f3",
    fighter_1: "Khabib Nurmagomedov",
    fighter_2: "Justin Gaethje",
    result: "W",
    event: "UFC 254",
    date: "2020-10-24",
    type: "Title Fight",
    round: 2,
    time: "1:34",
    finish: "Submission",
    sLpm: "25",
    atr_acc: "52%",
    td_avg: "2",
    td_acc: "100%"
  }
];

export const seedDatabase = async () => {
  // Clear existing (optional, but good for clean seed)
  // await supabase.from('fights').delete().neq('fight_id', 0);
  // await supabase.from('fighters').delete().neq('Player_id', '');

  const { error: fError } = await supabase.from('fighters').upsert(sampleFighters);
  const { error: fightError } = await supabase.from('fights').upsert(sampleFights);

  if (fError || fightError) {
    console.error("Seeding error:", fError, fightError);
    throw new Error("Failed to seed data. Check Supabase RLS policies.");
  }
  return true;
};
