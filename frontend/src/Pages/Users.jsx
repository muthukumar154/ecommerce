import { useState } from "react";
import { useGetUsersQuery, useUpdateUserMutation, useDeleteUserMutation } from "../slices/adminSlice"
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaCrown } from "react-icons/fa";
import { toast } from 'react-toastify';

const Users = () => {

    const { data: users, error, isLoading } = useGetUsersQuery();
    const [updateUser] = useUpdateUserMutation();
    const [deleteUser] = useDeleteUserMutation();
    const [openDropdown, setOpenDropdown] = useState(null);

    if (isLoading) return <p>Loading...</p>;
    if (error) return <p>Error loading users</p>;

    const handleUpdate = async (id, admin) => {
        const data = {
            id: id,
            isAdmin: !admin
        };

        const res = await updateUser(data);
        const isAdmin = res?.data?.isAdmin
        
        setOpenDropdown(null)
        toast.success(isAdmin ? "Admin added" : "Admin removed")

    }
    const handleDelete = async (id) => {
        try {
            const res = await deleteUser(id);
            if(res?.error?.data?.message){
                return toast.warning(res?.error?.data?.message)
            }
            toast.success("user deleted")
            
        } catch (err) {
            console.error(err);
            toast.error("Something went wrong")
        }
    };

    return (
        <div>
            <h1 className='text-3xl my-5'>All Users</h1>
            <div className="grid grid-cols-3 gap-3">
                {users.map((user) => (
                    <div key={user._id} className="col-span-1 shadow bg-white">
                        <div className="grid grid-cols-6 p-4">
                            <div className="col-span-1 bg-[#ff9f00] w-full h-[64px] rounded-full flex justify-center items-center">
                                <div className="text-3xl font-semibold text-white">{user?.name[0].toUpperCase()}</div>
                            </div>
                            <div className="col-span-4 px-5 py-1">
                                <div className="flex gap-2 items-center mb-1">
                                    <h3 className="text-xl font-semibold">{user?.name}</h3>
                                    {user.isAdmin && (
                                        <div className="bg-[#DA9100] text-white text-xs px-2 rounded-full font-semibold py-1 flex gap-1 items-center">
                                            <span>admin</span>
                                            <FaCrown/>
                                        </div>
                                    )}
                                </div>
                                <p className="text-sm text-gray-400">{user?.email}</p>
                            </div>
                            <div className="col-span-1 flex flex-col items-end gap-2 relative">
                                <BsThreeDotsVertical
                                    className="cursor-pointer"
                                    onClick={() => setOpenDropdown(openDropdown === user._id ? null : user._id)}
                                />
                                <button className="bg-blue-500 px-2 py-0.5 text-white rounded">View</button>
                                {openDropdown === user._id && (
                                    <div className="absolute top-5 right-0 bg-white w-44 shadow border border-gray-300">
                                        <button
                                            className="w-full text-left px-3 py-2 hover:bg-gray-100"
                                            onClick={() => { handleUpdate(user._id, user.isAdmin) }}
                                        >
                                            {user.isAdmin ? "Remove from admin" : "Make as admin"}
                                        </button>
                                        <button
                                            className="w-full text-left px-3 py-2 hover:bg-gray-100"
                                            onClick={() => { handleDelete(user._id) }}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Users