import  React, { useContext } from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { AllContext } from '../../context/CreateContext';
import Loading from '../shared components/Loading';
import { signOut } from 'firebase/auth';
import toast from 'react-hot-toast';
import { auth } from '../../../firebase.config';
import { IoIosLogOut } from 'react-icons/io';
import { Link } from 'react-router';

export default function ProfileMenu() {
    const {user, isLoading} = useContext(AllContext)
    
    const [anchorEl, setAnchorEl] = React.useState(null);
    const open = Boolean(anchorEl);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        signOut(auth)
        .then(() => {
            toast.success('Log out successfull!')
        })
    }
    
    if(isLoading) {
        return <Loading></Loading>
    }

    return (
        <div>
            <Button
                id="basic-button"
                aria-controls={open ? 'basic-menu' : undefined}
                aria-haspopup="true"
                aria-expanded={open ? 'true' : undefined}
                onClick={handleClick}
            >
                <img src={user?.photoURL || "./logo.png"} className='h-12 rounded-full w-12' />
            </Button>
            <Menu
                id="basic-menu"
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                slotProps={{
                    list: {
                        'aria-labelledby': 'basic-button',
                    },
                }}
            >
                <p className='text-center font-semibold mx-4'>{user.displayName}</p>
                <MenuItem onClick={handleClose}><Link to={"/dashboard"}>Dashboard</Link></MenuItem>
                <MenuItem onClick={handleLogout}><span className='text-red-500 mr-2'>Logout</span><IoIosLogOut color='red' size={24} /></MenuItem>
            </Menu>
        </div>
    );
}
