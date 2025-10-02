import { IoMdPower } from "react-icons/io";
import { useState, useEffect } from "react";
import { useGetProfileQuery, useUpdateProfileMutation } from "../slices/userApiSlice";
import { setCredentials } from "../slices/authSlice";
import { useDispatch } from "react-redux";


const Profile = () => {
    const [nameEdit, setNameEdit] = useState(false)

    const { data: user, error, isLoading } = useGetProfileQuery();
    const [name, setName] = useState("");
    const [updateProfile] = useUpdateProfileMutation();
    const dispatch = useDispatch();
    useEffect(() => {
        if (user) {
            setName(user.name);
        }
    }, [user]);


    if (isLoading) return <p>Loading..</p>
    if (error) return <p>ERROR: {error?.data?.message || error?.error || error?.message}</p>;

    const handleupdate = async () => {
        if (!nameEdit) {
            setNameEdit(!nameEdit)
        } else {
            setNameEdit(!nameEdit)
            const updatedUser = await updateProfile({name});
            console.log(updatedUser);
            dispatch(setCredentials({...updatedUser?.data}))
        }
    }


    return (
        <div className='min-h-lvh flex justify-center items-center'>
            <div className='bg-white p-4 max-w-xl w-full'>
                <h1 className='text-3xl text-blue-500 font-semibold text-center mb-3'>Profile Detail</h1>
                <div className='border border-solid border-gray-300 mb-4'></div>
                <div className='w-full flex justify-center items-center my-3'>
                    <div className='w-[85px] h-[85px] bg-[#ff9f00] rounded-full flex justify-center items-center text-4xl text-white font-semibold '>{user?.name[0]?.toUpperCase()}</div>
                </div>
                {/* <p className='text-md text-center w-full'>Hello, {profileName}</p> */}
                <label htmlFor="name" className='block text-gray-400 text-sm'>Full Name</label>
                <div className='flex justify-between'>
                    <input
                        type="text"
                        value={name}
                        className={`mb-0.5 outline-none pt-1 w-full ${nameEdit ? "" : "cursor-not-allowed"}`}
                        readOnly={!nameEdit}
                        onChange={(e) => setName(e.target.value)}
                    />
                    <button
                        className={nameEdit ? "bg-blue-500 py-1.5 px-4 text-white mb-1.5 cursor-pointer" : "px-4 text-lg cursor-pointer hover:text-blue-500"}
                        onClick={handleupdate}
                    >
                        {nameEdit ? "Save" : "Edit"}
                    </button>
                </div>
                <div className='border border-solid border-gray-300 mb-4'></div>
                <label htmlFor="name" className='block text-gray-400 text-sm'>Email</label>
                <div className='flex justify-between'>
                    <input
                        type="text"
                        value={user.email}
                        className="mb-0.5 outline-none pt-1 w-full cursor-not-allowed"
                        readOnly
                    />
                </div>
                <div className='border border-solid border-gray-300 mb-6'></div>
                <button className='bg-[#fb641b] px-2 py-1.5 w-full text-white font-semibold text-lg cursor-pointer rounded flex justify-center items-center gap-1'><IoMdPower size={20} />logout</button>
            </div>
        </div>
    )
}

export default Profile