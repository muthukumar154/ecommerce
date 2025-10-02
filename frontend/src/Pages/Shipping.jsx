import { FaPlus } from "react-icons/fa6";
import { useGetAddressQuery, useAddAddressMutation, useUpdateAddressMutation } from "../slices/orderSlice";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import PriceDetail from "../Components/PriceDetail";
import { Link } from "react-router-dom";
import { SelectedAddress } from "../slices/addressSlice";

const Shipping = () => {
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);
  const { data: Addresses, error, isLoading } = useGetAddressQuery();
  const initialFormState = {
    _id: "",
    name: "",
    phoneno: "",
    address: "",
    pincode: "",
    city: "",
    state: "",
    landmark: "",
    alternateNo: "",
    label: "",
    user: userInfo._id
  };
  const [addForm, setAddForm] = useState(false);
  const [EditForm, setEditForm] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [formdata, setFormData] = useState(initialFormState);
  const [selectedAddress, setSelectedAddress] = useState(null)
  const [addAddress] = useAddAddressMutation();
  const [updateAddress] = useUpdateAddressMutation();

  if (isLoading) return <p>Loading..</p>
  if (error) return <p>ERROR: {error?.data?.message || error?.error || error?.message}</p>;

  const handlechange = (e) => {
    setFormData({ ...formdata, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (isEdit) {
      const updatedAddress = await updateAddress(formdata);
      setEditForm(null);
      setIsEdit(false)
      setFormData(initialFormState)
    } else {
      const newAddress = await addAddress(formdata);
      setFormData(initialFormState)
    }

  }

  return (
    <div className='grid grid-cols-3 gap-4'>
      <div className='col-span-2 mt-8'>
        <div className="bg-white shadow">
          <h2 className='bg-[#2874f0] text-white text-lg font-semibold px-4 py-3.5'>DELIVERY ADDRESS</h2>
          <div className="bg-white py-4 px-6 shadow">
            <div
              className={`text-[#2874f0] text-md font-semibold flex items-center gap-2 cursor-pointer ${addForm ? "mb-3" : ""}`}
              onClick={() => setAddForm(!addForm)}
            >
              {addForm ?
                "Add new address" :
                <>
                  <FaPlus />
                  <span>Add a new address</span>
                </>
              }
            </div>
            {addForm &&
              <form onSubmit={handleSubmit}>
                <div className="flex gap-10 mb-3">
                  <input
                    type="text"
                    name="name"
                    value={formdata.name}
                    placeholder="name"
                    className="border border-gray-400 outline-gray-300 px-3 py-1.5 w-[300px]"
                    onChange={handlechange}
                  />
                  <input
                    type="tel"
                    name="phoneno"
                    value={formdata.phoneno}
                    placeholder="10-digit mobile number"
                    className="border border-gray-400 outline-gray-300 px-3 py-1.5 w-[300px]"
                    onChange={handlechange}
                  />
                </div>
                <div className="flex gap-10 mb-3">
                  <input
                    type="text"
                    name="address"
                    value={formdata.address}
                    placeholder="address"
                    className="border border-gray-400 outline-gray-300 px-3 py-5 w-[640px]"
                    onChange={handlechange}
                  />
                </div>
                <div className="flex gap-10 mb-3">
                  <input
                    type="tel"
                    name="pincode"
                    value={formdata.pincode}
                    placeholder="Pincode"
                    className="border border-gray-400 outline-gray-300 px-3 py-1.5 w-[300px]"
                    onChange={handlechange}
                  />
                  <input
                    type="text"
                    name="city"
                    value={formdata.city}
                    placeholder="city"
                    className="border border-gray-400 outline-gray-300 px-3 py-1.5 w-[300px]"
                    onChange={handlechange}
                  />
                </div>
                <div className="flex gap-10 mb-3">
                  <input
                    type="text"
                    name="state"
                    value={formdata.state}
                    placeholder="state"
                    className="border border-gray-400 outline-gray-300 px-3 py-1.5 w-[300px]"
                    onChange={handlechange}
                  />
                  <input
                    type="text"
                    name="landmark"
                    value={formdata.landmark}
                    placeholder="landmark (optional)"
                    className="border border-gray-400 outline-gray-300 px-3 py-1.5 w-[300px]"
                    onChange={handlechange}
                  />
                </div>
                <div className="flex gap-10 mb-5">
                  <input
                    type="text"
                    name="alternateNo"
                    value={formdata.alternateNo}
                    placeholder="alternate mobile no (optional)"
                    className="border border-gray-400 outline-gray-300 px-3 py-1.5 w-[300px]"
                    onChange={handlechange}
                  />
                  <select name="label" className="border border-gray-400 outline-gray-300 px-3 py-1.5 w-[300px] text-gray-500" onChange={handlechange}>
                    <option value="home">home</option>
                    <option value="work">work</option>
                  </select>
                </div>
                <div className="flex gap-5">
                  <button
                    type="submit"
                    className="bg-[#fb641b] py-1 px-12 text-white cursor-pointer"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    className="bg-[#fb641b] py-1 px-12 text-white cursor-pointer"
                    onClick={() => {
                      setFormData(initialFormState);
                      setAddForm(false)
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            }
          </div>
          {Addresses.map((address) => (
            <div key={address._id}>
              <div className="py-2 px-3">
                <label className="flex items-center gap-3 cursor-pointer mt-3">
                  <input
                    type="radio"
                    name="address"
                    className="accent-blue-500 w-4 h-4"
                    checked={selectedAddress === address._id}
                    onChange={() => {
                      setSelectedAddress(address._id)
                      dispatch(SelectedAddress(address))
                    }}
                  />
                  <span className="font-semibold whitespace-nowrap">{address.name}</span>
                  <span className="whitespace-nowrap text-xs py-1 px-2 bg-gray-300">{address.label.toUpperCase()}</span>
                  <span className="font-semibold">{address.phoneno}</span>
                  <div className="flex-1" />
                  {selectedAddress === address._id && (
                    <button
                      className="text-[#2874f0] font-semibold cursor-pointer"
                      onClick={() => {
                        setEditForm(address._id);
                        setIsEdit(true);
                        setFormData(address)
                      }}
                    >
                      Edit
                    </button>
                  )}
                </label>
                {EditForm === address._id ? "" : <p className="px-7 mt-1 mb-4">{address.address}</p>}
                {EditForm === address._id && isEdit && (
                  <form onSubmit={handleSubmit} className="mt-3">
                    <div className="flex gap-10 mb-3">
                      <input
                        type="text"
                        name="name"
                        value={formdata.name}
                        placeholder="name"
                        className="border border-gray-400 outline-gray-300 px-3 py-1.5 w-[300px]"
                        onChange={handlechange}
                      />
                      <input
                        type="tel"
                        name="phoneno"
                        value={formdata.phoneno}
                        placeholder="10-digit mobile number"
                        className="border border-gray-400 outline-gray-300 px-3 py-1.5 w-[300px]"
                        onChange={handlechange}
                      />
                    </div>
                    <div className="flex gap-10 mb-3">
                      <input
                        type="text"
                        name="address"
                        value={formdata.address}
                        placeholder="address"
                        className="border border-gray-400 outline-gray-300 px-3 py-5 w-[640px]"
                        onChange={handlechange}
                      />
                    </div>
                    <div className="flex gap-10 mb-3">
                      <input
                        type="tel"
                        name="pincode"
                        value={formdata.pincode}
                        placeholder="Pincode"
                        className="border border-gray-400 outline-gray-300 px-3 py-1.5 w-[300px]"
                        onChange={handlechange}
                      />
                      <input
                        type="text"
                        name="city"
                        value={formdata.city}
                        placeholder="city"
                        className="border border-gray-400 outline-gray-300 px-3 py-1.5 w-[300px]"
                        onChange={handlechange}
                      />
                    </div>
                    <div className="flex gap-10 mb-3">
                      <input
                        type="text"
                        name="state"
                        value={formdata.state}
                        placeholder="state"
                        className="border border-gray-400 outline-gray-300 px-3 py-1.5 w-[300px]"
                        onChange={handlechange}
                      />
                      <input
                        type="text"
                        name="landmark"
                        value={formdata.landmark}
                        placeholder="landmark (optional)"
                        className="border border-gray-400 outline-gray-300 px-3 py-1.5 w-[300px]"
                        onChange={handlechange}
                      />
                    </div>
                    <div className="flex gap-10 mb-5">
                      <input
                        type="text"
                        name="alternateNo"
                        value={formdata.alternateNo}
                        placeholder="alternate mobile no (optional)"
                        className="border border-gray-400 outline-gray-300 px-3 py-1.5 w-[300px]"
                        onChange={handlechange}
                      />
                      <select name="label" value={formdata.label} className="border border-gray-400 outline-gray-300 px-3 py-1.5 w-[300px] text-gray-500" onChange={handlechange}>
                        <option value="home">home</option>
                        <option value="work">work</option>
                      </select>
                    </div>
                    <div className="flex gap-5 mb-2">
                      <button
                        type="submit"
                        className="bg-[#fb641b] py-1 px-12 text-white cursor-pointer"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        className="bg-[#fb641b] py-1 px-12 text-white cursor-pointer"
                        onClick={() => {
                          setFormData(initialFormState);
                          setIsEdit(false)
                          setEditForm(null)
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
                {selectedAddress === address._id && !isEdit && (
                  <Link to="/payment">
                    <button
                      className="bg-[#fb641b] px-15 py-2 text-white font-semibold mb-2 ms-6 cursor-pointer"
                    >
                      DELIVER HERE
                    </button>
                  </Link>
                )}
              </div>
              <div className="border border-gray-300 w-full"></div>
            </div>
          ))}
        </div>
       
      </div>
      <div className='col-span-1'>
        <div className="bg-white mt-14 py-3 shadow sticky top-20">
          <PriceDetail />
        </div>
      </div>
    </div>
  )
}


export default Shipping