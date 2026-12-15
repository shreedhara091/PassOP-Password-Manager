import React from 'react'
import { useRef, useState, useEffect } from 'react'
import { CopyIcon } from "@animateicons/react/lucide";
import { ToastContainer, toast } from 'react-toastify';
import { Delete02Icon, Edit02Icon } from "@animateicons/react/huge";
import { v4 as uuidv4 } from 'uuid';

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()
    const [form, setForm] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([]);

    const getPasswords = async () => {
        try {
            const request = await fetch(API_URL);
            if (!request.ok) throw new Error("Failed to fetch passwords");

            const passwords = await request.json();
            setPasswordArray(passwords);
        } catch (error) {
            console.error("Error fetching passwords:", error);
            toast.error("Unable to fetch passwords");
        }
    };

    useEffect(() => {
        getPasswords()
    }, [])

    const copyText = (text) => {
        toast('Copied to Clipboard!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark"
        });
        navigator.clipboard.writeText(text)
    }

    const showPassword = () => {
        // passwordRef.current.type = "text";
        if (ref.current.src.includes("/visibility_off.png")) {
            ref.current.src = "/eye.png";
            passwordRef.current.type = "password";

        }
        else {
            ref.current.src = "/visibility_off.png";
            passwordRef.current.type = "text";

        }
    }
    const savePassword = async () => {
        if (
            form.site.length > 3 &&
            form.username.length > 3 &&
            form.password.length > 3
        ) {
            try {
                const id = form.id || uuidv4();
                const passwordData = { ...form, id };

                // Delete the old record when editing
                if (form.id) {
                    await fetch(API_URL, {
                        method: "DELETE",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ id })
                    });
                }

                // Save the updated or new record
                const response = await fetch(API_URL, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(passwordData)
                });

                if (!response.ok) throw new Error("Failed to save password");

                setPasswordArray(prev =>
                    form.id
                        ? [...prev.filter(item => item.id !== id), passwordData]
                        : [...prev, passwordData]
                );

                setForm({ site: "", username: "", password: "" });

                toast.success("Password saved!");
            } catch (error) {
                console.error("Error saving password:", error);
                toast.error("Unable to save password");
            }
        } else {
            toast.error("Please fill all fields with more than 3 characters!");
        }
    };
    const deletePassword = async (id) => {
        const confirmDelete = confirm("Do you really want to delete password?");

        if (!confirmDelete) return;

        try {
            const response = await fetch(API_URL, {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id })
            });

            if (!response.ok) throw new Error("Failed to delete password");

            setPasswordArray(prev => prev.filter(item => item.id !== id));

            toast.success("Password deleted!");
        } catch (error) {
            console.error("Error deleting password:", error);
            toast.error("Unable to delete password");
        }
    };
    const editPassword = (id) => {
        console.log("editing password with id", id)
        setForm({ ...passwordArray.filter(i => i.id === id)[0], id: id })
        setPasswordArray(passwordArray.filter(item => item.id !== id))
    }
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }
    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />
            <div className="md:myContainer text-center min-h-[88.2vh] p-3 " >
                <h1 className='font-bold text-4xl '>
                    <span className='text-green-600'>&lt;</span>
                    <span>Pass</span>
                    <span className='text-green-600'>OP/&gt; </span>
                </h1>
                <p className='text-green-900 text-lg font-bold' >Your own password manager</p>
                <div className="text-white flex flex-col p-4 md:gap-8 gap-5 justify-center items-center">
                    <input name='site' value={form.site} onChange={handleChange} type="text" placeholder='Enter Website URL' className="border border-green-800  rounded-full w-full text-black py-1 px-4 " id='site' />
                    <div className="flex flex-col md:flex md:flex-row   w-full justify-between md:gap-8 gap-5">
                        <input name='username' value={form.username} onChange={handleChange} type="text" placeholder='Enter Username' className="border border-green-800 rounded-full w-full text-black py-1 px-4 " id='username' />
                        <div className="relative text-black ">
                            <input ref={passwordRef} type='password' name='password' value={form.password} onChange={handleChange} placeholder='Enter Password' className="border border-green-800  rounded-full w-full text-black py-1 px-4 " id='password' />
                            <span className='absolute md:right-1.5 right-1 md:top-1.5 top-2 cursor-pointer' onClick={showPassword}>
                                <img ref={ref} src="/eye.png" className='invert' alt="Toggle password" width={20} height={20} /></span>
                        </div>
                    </div>
                    <button onClick={savePassword} className='px-4 border-2 border-green-900  py-1 gap-2 w-fit font-bold hover:bg-green-300 flex justify-center items-center bg-green-400 rounded-full text-black'>
                        <img src="/add.webp" alt="" width={40} />
                        Save</button>
                </div>
                 <h2 className='text-2xl text-left py-2  font-bold'>Your Passwords</h2>
                <div className="password w-full overflow-x-auto">
                   
                    {passwordArray.length === 0 && <div>No Password to show</div>}
                    {passwordArray.length != 0 && <table className="table-auto w-full min-w-[550px] rounded-md overflow-hidden mb-10">
                        <thead className='bg-green-800 text-white'>
                            <tr>
                                <th className='py-2 '>Site</th>
                                <th className='py-2'>Username</th>
                                <th className='py-2'>Password</th>
                                <th className='py-2'>Actions</th>
                            </tr>
                        </thead>
                        <tbody className='bg-green-100'>
                            {passwordArray.map((item, index) => {
                                return <tr key={index}>
                                    <td className=' py-2 border border-white text-center '>
                                        <div className='flex justify-center'>
                                            <a href={item.site} target="_blank" >{item.site}</a>
                                            <div className='cursor-pointer ' onClick={() => { copyText(item.site) }}>
                                                <CopyIcon className='p-2' size={20} duration={1} color="#000000" />
                                            </div>
                                        </div>
                                    </td>
                                    <td className='py-2 border border-white text-center '>
                                        <div className='flex justify-center'>
                                            <span>
                                                {item.username}</span>
                                            <div className='cursor-pointer ' onClick={() => { copyText(item.username) }}>
                                                <CopyIcon className='p-2' size={20} duration={1} color="#000000" />
                                            </div>
                                        </div>
                                    </td>
                                    <td className=' py-2 border border-white text-center '>
                                        <div className='flex justify-center '>
                                            <span>{"*".repeat(item.password.length)}
                                            </span>

                                            <div className='cursor-pointer' onClick={() => { copyText(item.password) }}>
                                                <CopyIcon className='p-2' size={20} duration={1} color="#000000" />
                                            </div>
                                        </div>
                                    </td>
                                    <td className=' py-2 border border-white text-center flex justify-center gap-4 items-center'>
                                        <span className='cursor-pointer' onClick={() => { editPassword(item.id) }}>
                                            <Edit02Icon className='p-1' size={25} duration={1} color="#000000" />
                                        </span>
                                        <span className='cursor-pointer' onClick={() => { deletePassword(item.id) }}>
                                            <Delete02Icon className='p-1' size={25} duration={1} color="#000000" />
                                        </span>
                                    </td>
                                </tr>
                            })}
                        </tbody>
                    </table>}
                </div>
            </div>
        </>
    )
}
export default Manager
