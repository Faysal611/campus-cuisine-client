import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { axiosInstance } from '../../axios/axios';
import Loading from '../shared components/Loading';
import { Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { FaEye, FaTrash } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router';

const AllReviews = () => {
    const navigate = useNavigate();
    const {data:reviewsObj, isLoading, refetch} = useQuery({
        queryKey: ["reviews"],
        queryFn: async () => {
            const {data} = await axiosInstance("/allReviews")
            return data;
        }
    })

    const onDelete = async(id) => {
        const { data } = await axiosInstance.delete(`/delete-review/${id}`)
        if(data.deletedCount) {
            toast.success("Review Deleted!")
            refetch()
        }
    }

    const onView = (mealId) => {
        navigate(`/meal/${mealId}`)
    }

    if(isLoading) return <Loading></Loading>

    return (
        <TableContainer component={Paper}>
            <Table>
                <TableHead sx={{ backgroundColor: '#034f39' }}>
                    <TableRow sx={{ '& th': { border: '1px solid #ccc' } }}>
                        <TableCell sx={{ color: '#fff' }}>Meal Title</TableCell>
                        <TableCell sx={{ color: '#fff' }}>Likes</TableCell>
                        <TableCell sx={{ color: '#fff' }}>Rating</TableCell>
                        <TableCell sx={{ color: '#fff' }}>Actions</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {reviewsObj.map((meal, index) => (
                        <TableRow key={index} sx={{ '& td': { border: '1px solid #ccc' } }}>
                            <TableCell>{meal.title}</TableCell>
                            <TableCell>{meal.like}</TableCell>
                            <TableCell>{meal.star}</TableCell>
                            <TableCell>
                                <Button
                                    variant="outlined"
                                    color="error"
                                    size="small"
                                    onClick={() => onDelete(meal._id)}
                                    sx={{ mr: 1 }}
                                >
                                    <FaTrash />
                                </Button>
                                <Button
                                    variant="outlined"
                                    color="primary"
                                    size="small"
                                    onClick={() => onView(meal.mealId)}
                                >
                                    <FaEye />
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};

export default AllReviews;