"use client";

import React, { useState } from "react";
import { Table, Button, Popconfirm } from "antd";
import { useAppSelector, useAppDispatch } from "@/store";
import { UserFormModal } from "@/components/UserFormModal/UserFormModal";
import { User } from "@/types/user";
import { removeUser } from "@/store/usersSlice";

export const UserTable = () => {
  const users = useAppSelector((state) => state.users.users);
  const dispatch = useAppDispatch();

  const [modalVisible, setModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const handleAdd = () => {
    setEditingUser(null);
    setModalVisible(true);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setModalVisible(true);
  };

  const handleDelete = (id: string) => {
    dispatch(removeUser(id));
  };

  const columns = [
    { title: "ID", dataIndex: "id", key: "id" },
    { title: "Имя", dataIndex: "name", key: "name" },
    { title: "Email", dataIndex: "email", key: "email" },
    { title: "Телефон", dataIndex: "phone", key: "phone" },
    { title: "Роль", dataIndex: "role", key: "role" },
    {
      title: "Действия",
      key: "actions",
      render: (_value: unknown, record: User) => (
        <>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 15,
            }}
          >
            <Button type="primary" onClick={() => handleEdit(record)}>
              Редактировать
            </Button>
            <Popconfirm
              title="Удалить пользователя?"
              onConfirm={() => handleDelete(record.id)}
            >
              <Button type="primary" danger>
                Удалить
              </Button>
            </Popconfirm>
          </div>
        </>
      ),
    },
  ];

  return (
    <div>
      <Button type="primary" style={{ marginBottom: 16 }} onClick={handleAdd}>
        Добавить пользователя
      </Button>

      <Table<User>
        dataSource={users}
        columns={columns}
        rowKey="id"
        pagination={{ pageSize: 10 }}
      />

      <UserFormModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        defaultValues={editingUser}
      />
    </div>
  );
};
