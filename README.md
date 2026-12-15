Storegg – Mini Marketplace App

Mobile React Native Bootcamp Project 2026

- Nama: Valerie Laurentius
- NIM: (3002749963)

Fitur

- Home: daftar produk dari FakeStoreAPI, search, toggle Grid/List, saldo coin, tombol ke My Products dan Mini Game
- Product Detail: detail produk, Buy (kurangi coin, masuk My Products) dan Sell (tambah coin, keluar dari My Products)
- My Products: produk yang dibeli, total item dan total value, disimpan dengan redux-persist
- Mini Game (Lucky Egg): tap telur untuk hadiah acak 10/25/50 coin

Tech Stack
React Native (Expo, Expo Router), TypeScript, Redux Toolkit, redux-persist, AsyncStorage, TanStack Query, Axios, Lucide icons

Cara Menjalankan

1. `npm install`
2. `npx expo start`
3. Scan QR code dengan aplikasi Expo Go

Catatan
Harga produk dari API dikonversi menjadi coin (harga ÷ 2, minimal 5). Saldo awal 100 coin.
