import React, { useState } from 'react';
import { updateProfile } from 'firebase/auth';
import { auth } from '../../firebase'
import { db } from '../../firebase'
import { doc, updateDoc } from 'firebase/firestore';


const Setting = () => {


    const [email, setEmail] = useState(localStorage.getItem('email'));
    const [password, setPassword] = useState('');
    const [displayName, setDisplayName] = useState(localStorage.getItem('CName'));
    const updateCompanyName = () => {
        updateProfile(auth.currentUser, {
            displayName: displayName
        })
            .then(res => {
                window.location.reload()
                localStorage.setItem('CName', displayName)
                updateDoc(doc(db, 'users', localStorage.getItem('uid')), {
                    displayName: displayName
                })
            })

    }
    return (
        <div>
            <p>Setting</p>
            <div className='setting-wrapper'>
                <div className='profile-information'>
                    <input onChange={e => { setDisplayName(e.target.value) }} type='text' placeholder='company name' value={displayName} />
                    <button onClick={updateCompanyName}>Update Company Name</button>

                </div>

            </div>
        </div>
    )
}

export default Setting