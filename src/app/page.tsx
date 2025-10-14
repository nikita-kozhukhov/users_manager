"use client";

import React from "react";
import { UserTable } from "@/components/UserTable/UserTable";

export default function HomePage() {
  return (
    <main className="main">
      <h1 className="header">Управление списком пользователей</h1>
      <UserTable />
    </main>
  );
}
