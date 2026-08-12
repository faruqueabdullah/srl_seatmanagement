"use client";

import { useEffect, useMemo, useState } from "react";
import { Table } from "@/components/shared/Table";
import { getMemberColumns } from "@/components/shared/MembersColumn";
import PageHeader from "@/components/shared/PageHeader";
import {
  createMember,
  fetchMembersData,
  updateUser,
} from "@/services/userServices";
import DrawerMember from "./Drawer";
import { useAuth } from "@/contexts/AuthContext";
import AddmemberDrawer from "./AddmemberDrawer";

export default function MembersPage() {
  const [memberList, setMemberList] = useState([]);
  const [loading, setLoading] = useState(false);
  // const [error, setError] = useState(null); later use
  const [openDrawer, setOpenDrawer] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [toggleStatus, setToggleStatus] = useState(null);
  const [drawerMode, setDrawerMode] = useState("view");
  const [openAddmemberDrawer, setOpenAddmemberDrawer] = useState(false);
  const [addMemberLoading, setAddMemberLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    gender: "",
  });

  const [addMemberFormData, setAddMemberFormData] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "",
    password: "",
  });

  // console.log(memberList);

  const { currentUser } = useAuth();

  useEffect(() => {
    const getMembers = async () => {
      try {
        setLoading(true);
        const members = await fetchMembersData();
        setMemberList(members);
      } catch (error) {
        console.log(error.message);
      } finally {
        setLoading(false);
      }
    };

    getMembers();
  }, []);

  const handleView = (member) => {
    setSelectedMember(member);
  };

  const handleEdit = (member) => {
    setSelectedMember(member);
    setFormData({
      name: member.name,
      phone: member.phone,
      gender: member.gender,
    });
    // console.log("Editing member:", member);
  };

  const handleToggleStatus = async (member) => {
    setToggleStatus(member);
  };

  const columns = useMemo(
    () =>
      getMemberColumns({
        onView: handleView,
        onEdit: handleEdit,
        onToggleStatus: handleToggleStatus,
        setSelectedMember: setSelectedMember,
        setOpenDrawer: setOpenDrawer,
        setDrawerMode: setDrawerMode,
      }),
    [],
  );

  // handling active and inactive state
  const handleConfirmtoggleStatus = async () => {
    const { uid, isActive } = toggleStatus;
    try {
      await updateUser(uid, { isActive: !isActive });

      // updating member data locally
      setMemberList((prev) => {
        return prev.map((member) =>
          member.uid === uid
            ? { ...member, isActive: !member.isActive }
            : member,
        );
      });

      // close dialog
      setToggleStatus(null);
    } catch (error) {
      console.log(error.message);
    }
  };

  // submitting edit changes to database
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone || !formData.gender) return;

    const uid = selectedMember.uid;
    try {
      await updateUser(uid, formData);

      // updating member data locally
      setMemberList((prev) =>
        prev.map((member) =>
          member.uid === uid ? { ...member, ...formData } : member,
        ),
      );

      handleResetEdit();
      setOpenDrawer(false);
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleResetEdit = () => {
    setFormData({ name: "", phone: "", gender: "" });
  };

  // handeling addMember
  const handleAddmember = async (e) => {
    e.preventDefault();

    const { name, email, phone, gender, password } = addMemberFormData;
    if (
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !gender ||
      !password
    ) {
      console.log("Form data can not be empty");
      return;
    }

    try {
      setAddMemberLoading(true)
      const result = await createMember(addMemberFormData, currentUser);
      console.log(result);
      const newMember = result.member;

      // updating the UI immediately
      setMemberList((prev) => [
        ...prev,
        { ...newMember, createdAt: new Date().toISOString() },
      ]);
      resetAddMemberFormData();
      setOpenAddmemberDrawer(false);
    } catch (error) {
      console.log(error.message);
    }finally{setAddMemberLoading(false)}
  };

  const resetAddMemberFormData = () => {
    setAddMemberFormData({
      name: "",
      email: "",
      phone: "",
      gender: "",
      password: "",
    });
  };

  if (loading) return <div>...Loading</div>;

  return (
    <div className="max-h-[calc(100vh-69px)] overflow-y-auto w-full bg-white border border-slate-200 shadow-sm p-4">
      <PageHeader
        title={"Members"}
        description={"Manage all registered library members"}
        action={
          <button
            onClick={() => setOpenAddmemberDrawer(true)}
            className="text-lg bg-blue-400 text-white rounded-xl px-3 py-1.5"
          >
            Add member
          </button>
        }
      />
      <Table members={memberList} columns={columns} />
      {openDrawer && (
        <DrawerMember
          openDrawer={openDrawer}
          setOpenDrawer={setOpenDrawer}
          selectedMember={selectedMember}
          drawerMode={drawerMode}
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
          handleResetEdit={handleResetEdit}
        />
      )}

      {toggleStatus && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-20 flex justify-center items-center">
          <div className="w-84 rounded-sm p-5 border bg-white">
            <p>
              Are you sure want to{" "}
              {toggleStatus.isActive ? "deactivate" : "activate"}{" "}
              {toggleStatus.name} ?
            </p>
            <div className="flex items-center justify-center gap-4 mt-5">
              <button
                onClick={() => setToggleStatus(false)}
                className="px-3 py-1.5 bg-red-400 rounded "
              >
                cancel
              </button>
              <button
                onClick={handleConfirmtoggleStatus}
                className="px-3 py-1.5 bg-green-400 rounded"
              >
                {" "}
                {toggleStatus.isActive ? "deactivate" : "activate"}
              </button>
            </div>
          </div>
        </div>
      )}

      {openAddmemberDrawer && (
        <AddmemberDrawer
          openAddmemberDrawer={openAddmemberDrawer}
          setOpenAddmemberDrawer={setOpenAddmemberDrawer}
          formData={addMemberFormData}
          setFormData={setAddMemberFormData}
          handleSubmit={handleAddmember}
          resetAddMemberFormData={resetAddMemberFormData}
          loading={addMemberLoading}
         
        />
      )}
    </div>
  );
}
