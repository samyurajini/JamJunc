import React, { useContext, useState } from 'react'
import toast from 'react-hot-toast';
import Languages from "./JSON/languages.json";
import Cities from "./JSON/cities.json";
import Countries from "./JSON/countries.json";
import States from "./JSON/states.json"
import { AuthUserContext } from '../../Context/AuthContextApi';
import { doc, setDoc } from 'firebase/firestore';
import { __DB } from '../../Backend/firebaseconfig';
import { useLocation, useNavigate } from 'react-router-dom';
const AddProfile = () => {
  let {authUser}=useContext(AuthUserContext);
  let navigate=useNavigate();
  let location=useLocation()
  let [userDetails,setUserDetails]=useState({
    username:location?.state?.username,
    contactnumber:location?.state?.contactnumber,
    gender:location?.state?.gender,
    dob:location?.state?.dob,
    age:location?.state?.age,
    lang:location?.state?.lang,
    state:location?.state?.state,
    country:location?.state?.country,
    city:location?.state?.city,
    address:location?.state?.address,
    role:"user"
  })
  //destructing user details
  let {username,contactnumber,gender,dob,age,lang,state,country,city,address,role}=userDetails;
  let handleInputChange=(e)=>{
    let name=e.target.name;
    let value=e.target.value;
    setUserDetails({...userDetails,[name]:value});
  }

  let handleSubmit=async(e)=>{
    e.preventDefault();
    try {
      //extracting properties from authuser
      let {displayName,photoURL,email,uid}=authUser;
      //create object to send inside the database which is programmaticaly called as payload
      //payload is nothing but the actual object which is sent to the db
      //in the programming language actual object is PayLoad
      let payload={
        ...userDetails,
        displayName,
        photoURL,
        email,
        uid
      }

      //step 1: create a document refermce inside the db and that db is called the cloudfirestore
      let user_profile_collection=doc(__DB,"user_details",uid);
      //step 2: set or store the data inside db
       await setDoc(user_profile_collection,payload);
       navigate("/user/profile");
       toast.success("User details has been updated successfully")
    } catch (error) {
      toast.error(error.slice(5));
      console.log("error while uploading data",error);
      
    }
    toast.success("User details has been updated successfully")
  }
  return (
    <section className='w-full h-[calc(100vh-70px)] flex justify-center items-center flex-col'>
      <article className='w-[80%] bg-gray-600'>
        <header className='w-full h-[70px] border bg-gray-800 flex justify-center items-center text-4xl font-semibold rounded-md'>
          <span>Add User Details</span>
        </header>
      </article>
      <main className='w-[80%] bg-gray-600'>
        <form className='w-full h-[500px] border bg-blend-color text-xl flex justify-between rounded-md' onSubmit={handleSubmit}>
          <table>
            <tr>
              <td className='px-6'><label htmlFor='username'>Username</label></td>
              <td className='px-12'><label htmlFor='contactNumber'>Contact Number</label></td>
              <td className='px-12'><label htmlFor='gender'>Gender</label></td>

            </tr>
            <tr>
              <td className='px-6'><input name='username' id='username' type="text" onChange={handleInputChange} className='border rounded-md' value={username}/></td>
              <td className='px-12'><input name='contactnumber' id='contactnumber' type="number" className='border rounded-md' onChange={handleInputChange} value={contactnumber}/></td>
              <td>
                <div className='w-[255px] py-1 rounded-md ml-12 border text-[15px] flex justify-evenly'>
                  <input type="radio" name='Gender' value="male" onChange={handleInputChange} checked={gender==="male"} />Male
                  <input type="radio" name='Gender' value="female" onChange={handleInputChange} checked={gender==="female"}/>Female
                  <input type="radio" name='Gender'value="others" onChange={handleInputChange} checked={gender==="others"} />Others
                </div>
              </td>

            </tr>
            <tr>
              <td className='px-6'><label htmlFor='dob'>DOB</label></td>
              <td className='px-12'> <label htmlFor="age"></label> Age</td>
              <td className='px-12'><label htmlFor="lang"></label> Languge</td>
            </tr>
            <tr>
              <td className='px-6'><input type="date" id='dob' name='dob' className='border w-[250px] rounded-md' onChange={handleInputChange} value={dob}/></td>
              <td className='px-12'><input type="number" id='age' name='age' className='border rounded-md' onChange={handleInputChange} value={age} /></td>
              <td className='px-12'><input type="text" id='lang' name='lang' className='border rounded-md' onChange={handleInputChange} list='langList' value={lang}/>
              <datalist id='langList'>
                {
                  Languages.map((language,index)=>{
                    return <option key={index}>{language}</option>
                  })
                }
              </datalist></td>

            </tr>
            <tr>
              <td className='px-6'><label htmlFor='state'>State</label></td>
              <td className='px-12'><label htmlFor='country'>Country</label></td>
              <td className='px-12'><label htmlFor='city'>City</label></td>

            </tr>
            <tr>
              <td className='px-6'><input type="text" name='state' id='state' className='border rounded-md' onChange={handleInputChange} list='states' value={state}/>
              <datalist id='states'>
                {
                  States.map((states,index)=>{
                    return <option key={index}>{states}</option>
                  })
                }
              </datalist></td>
              <td className='px-12'><input type="text" name='country' id='country' className='border rounded-md' onChange={handleInputChange} list='Country' value={country} />
              <datalist id='Country'>
                {
                  Countries.map((country,index)=>{
                    return <option key={index}>{country}</option>
                  })
                }
              </datalist></td>
              <td className='px-12'><input type="text" name='city' id='city' className='border rounded-md' onChange={handleInputChange} list='City' value={city}/>
              <datalist id='City'>
                {
                  Cities.map((city,index)=>{
                    return <option key={index}>{city}</option>
                  })
                }
              </datalist></td>
            </tr>
            <tr >
              <td className='px-6'><label htmlFor="">Address</label>
              </td>
            </tr>
            <tr>
              <td colSpan={3}>
                <textarea className='border w-[925px] ml-6 rounded-md' onChange={handleInputChange} value={address} name='address' id='address'/>
              </td>
            </tr>
            <tr >
              <td colSpan={3} >
                <div className='flex justify-center mb-4'>
                  <button className='px-12 py-1 bg-blue-700 rounded-md hover:bg-blue-600 ' >Add user</button>
                </div>
              </td>
            </tr>
          </table>
        </form>
      </main>
    </section>
  )
}

export default AddProfile;