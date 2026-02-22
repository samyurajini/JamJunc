import { collection, getDocs } from 'firebase/firestore'
import React, { useEffect, useState } from 'react'
import { __DB } from '../Backend/firebaseconfig'
import { IoMusicalNotesSharp } from "react-icons/io5";
import { NavLink } from 'react-router-dom';
import Spinner from '../Helper/Spinner';
const PopularAlbums = () => {
    let [albums, setAlbums] = useState(null);
    useEffect(() => {
        let fetchAlbums = async () => {
            //now we will fetch the album from the db
            let albumCollectionRef = collection(__DB, "music_albums");
            let getAlbums = await getDocs(albumCollectionRef);
            console.log(getAlbums);
            //now we will extract required data
            let albumData = getAlbums.docs.map((album) => ({
                ...album?.data(),
                song: album?.data()?.songs || []
            }))
            console.log("ALbum Data:", albumData);
            setAlbums(albumData);
        }
        //call the function
        fetchAlbums();
    }, []);
    return (
        <section className='w-[80vw]'>
            {albums ? (<article className='w-full'>
                <header className='w-full p-5 flex items-center gap-2'>
                    <span className='text-3xl'><IoMusicalNotesSharp /></span>
                    <h1 className='text-3xl font-bold'>Popular Albums</h1>
                </header>
                <main className='w-full'>
                    <div className='px-6 w-full flex gap-5 items-center'>
                        {albums.map((album, index) => {
                            return <NavLink to=
                                {`album-details/${album?.albumTitle}`}
                                key={index}
                                state={album}>
                                <div className='w-[240px] h-[330px] bg-black/50 p-4 rounded-lg hover:bg-black hover:ring-1 hover:ring-amber-500'>
                                    <img
                                        src={album?.albumThumbnail}
                                        alt={album?.albumTitle}
                                        className='w-full h-[250px] object-cover rounded-md hover:scale-105 transition-all duration-100 ease-linear' />
                                    <h1 className='py-2 px-10 bg-black mt-2 rounded text-xl text-center'>{album?.albumTitle}</h1>
                                </div>
                            </NavLink>
                        })}
                    </div>
                </main>
            </article>) : (<section className='w-[100%] h-[100vh] fixed top-0 left-[7%]'>
                <Spinner />
            </section>)}

        </section>
    );
}

export default PopularAlbums
