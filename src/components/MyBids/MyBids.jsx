import React, { use, useEffect, useState } from 'react';
import { AuthContext } from '../../Contexts/AuthContext';
import Swal from 'sweetalert2';

const MyBids = () => {
    const { user } = use(AuthContext);
    const [bids, setBids] = useState([]);

    useEffect(() => {
        if (user?.email) {
            fetch(`http://localhost:3000/bids?email=${user.email}`)
                .then(res => res.json())
                .then(data => {
                    console.log(data);
                    setBids(data);
                })
        }
    }, [user?.email])

    const handleDeleteBid = (_id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {

                fetch(`http://localhost:3000/bids/${_id}`, {
                    method: 'DELETE',
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your bid has been deleted.",
                                icon: "success"
                            });

                            const remainingBids = bids.filter(bidd => bidd._id !== _id);
                            setBids(remainingBids);
                        }
                    })

            }
        });
    }
    return (
        <div>
            <h2>My Bids {bids.length}</h2>

            <div className="overflow-x-auto">
                <table className="table table-zebra">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>SL No.</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Bid Price</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* row 1 */}
                        {
                            bids.map((bidd, index) =>
                                <tr>
                                    <th>{index + 1}</th>
                                    <td>{bidd.buyer_name}</td>
                                    <td>{bidd.buyer_email}</td>
                                    <td>{bidd.bid_price}</td>
                                    <td>
                                        {bidd.status === "Pending" ? <div className='badge badge-warning'>{bidd.status}</div> : <div className='badge badge-success'>{bidd.status}</div>}
                                    </td>
                                    <td><button
                                        onClick={() => handleDeleteBid(bidd._id)}
                                        className="btn btn-outline btn-xs">Remove</button></td>
                                </tr>
                            )
                        }

                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyBids;