// --------------------------------------------------------


// AdminPanel.jsx

import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const API_URL =
  process.env.REACT_APP_API_URL ||
  "http://localhost:5000/api";

const servicesList = [
  "Hair Cut",
  "Beard Styling",
  "Facial",
  "Hair Coloring",
  "Hair Spa",
  "Groom Package",
];

function AdminPanel() {

  const [bookings, setBookings] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  // EDIT
  const [showEditModal,
    setShowEditModal] =
    useState(false);

  const [editData,
    setEditData] =
    useState(null);

  const [editLoading,
    setEditLoading] =
    useState(false);

  // DELETE
  const [deleteId,
    setDeleteId] =
    useState(null);

  const [deleteLoading,
    setDeleteLoading] =
    useState(false);

  const [showDeleteModal,
    setShowDeleteModal] =
    useState(false);

  // TABLE FEATURES
  const [searchTerm,
    setSearchTerm] =
    useState("");

  const [selectedDate,
    setSelectedDate] =
    useState("");

  const [currentPage,
    setCurrentPage] =
    useState(1);

  const [rowsPerPage,
    setRowsPerPage] =
    useState(10);

  const navigate =
    useNavigate();

  const token = localStorage.getItem("adminToken");

  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  // ==========================================
  // FETCH BOOKINGS
  // ==========================================

  useEffect(() => {
    fetchBookings();
  }, []);

  async function fetchBookings() {


    setLoading(true);

    try {

      const res =
        await axios.get(
          `${API_URL}/bookings`,
          config
        );

      setBookings(res.data);

    } catch (err) {

      toast.error(
        "Failed to load bookings"
      );

    } finally {

      setLoading(false);
    }


  }

  // ==========================================
  // STATUS CHANGE
  // ==========================================

  async function handleStatusChange(
    id,
    newStatus
  ) {


    try {

      await axios.put(
        `${API_URL}/bookings/${id}`,
        {
          status: newStatus,
        },
        config,
      );

      setBookings((prev) =>
        prev.map((b) =>
          b._id === id
            ? {
              ...b,
              status: newStatus,
            }
            : b
        )
      );

      toast.success(
        "Status Updated"
      );

    } catch (err) {

      toast.error(
        "Failed to update status"
      );
    }


  }

  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = () => {


    localStorage.removeItem(
      "adminToken"
    );

    toast.success(
      "Logged out successfully"
    );

    setTimeout(() => {

      navigate("/");

    }, 1000);


  };

  // ==========================================
  // EDIT
  // ==========================================

  function openEditModal(
    booking
  ) {


    setEditData({
      ...booking,
    });

    setShowEditModal(true);


  }

  function handleEditChange(e) {


    setEditData({

      ...editData,

      [e.target.name]:
        e.target.value,
    });


  }

  async function handleEditSubmit(e) {

    e.preventDefault();

    setEditLoading(true);

    try {

      const res =
        await axios.put(
          `${API_URL}/bookings/${editData._id}`,
          editData,
          config
        );

      setBookings((prev) =>
        prev.map((b) =>
          b._id === editData._id
            ? res.data
            : b
        )
      );

      toast.success(
        "Booking Updated"
      );

      setShowEditModal(false);

    } catch (err) {

      toast.error(
        "Failed to update booking"
      );

    } finally {

      setEditLoading(false);
    }


  }

  // ==========================================
  // DELETE
  // ==========================================

  function openDeleteModal(id) {
    setDeleteId(id);
    setShowDeleteModal(true);
  }

  async function handleDelete() {


    setDeleteLoading(true);

    try {

      await axios.delete(
        `${API_URL}/bookings/${deleteId}`,
        config,
      );

      setBookings((prev) =>
        prev.filter(
          (b) =>
            b._id !== deleteId
        )
      );

      toast.success(
        "Booking Deleted"
      );

      setShowDeleteModal(false);

    } catch (err) {

      toast.error(
        "Delete failed"
      );

    } finally {

      setDeleteLoading(false);
    }
  }

  // ==========================================
  // STATUS BADGE
  // ==========================================

  function StatusBadge({
    status,
  }) {


    let cls =
      "status-badge-pending";

    if (
      status === "Scheduled"
    )
      cls =
        "status-badge-scheduled";

    if (
      status === "Cancelled"
    )
      cls =
        "status-badge-cancelled";

    return (
      <span className={cls}>
        {status}
      </span>
    );


  }

  // ==========================================
  // FILTER
  // ==========================================

  const filteredBookings =
    bookings.filter(
      (booking, index) => {
        const bookingNumber =
          (
            index + 1
          ).toString();

        const matchesSearch =
          booking.phone
            ?.toString()
            .includes(searchTerm);

        const matchesDate =
          selectedDate === "" ||
          booking.date ===
          selectedDate;

        return (
          matchesSearch &&
          matchesDate
        );
      }
    );

  // ==========================================
  // PAGINATION
  // ==========================================

  const totalPages =
    Math.ceil(
      filteredBookings.length /
      rowsPerPage
    );

  const indexOfLastBooking =
    currentPage *
    rowsPerPage;

  const indexOfFirstBooking =
    indexOfLastBooking -
    rowsPerPage;

  const currentBookings =
    filteredBookings.slice(
      indexOfFirstBooking,
      indexOfLastBooking
    );

  return (


    < div
      style={{
        backgroundColor:
          "#1a1a1a",

        minHeight: "100vh",
      }}
    >

      {/* HEADER */}
      < div className="admin-header-bar" >

        <div className="container d-flex justify-content-between align-items-center">

          <div>

            <span
              style={{
                fontFamily:
                  "Playfair Display, serif",

                fontSize:
                  "1.4rem",

                color:
                  "#c9a84c",

                letterSpacing:
                  "2px",
              }}
            >
              ✂ ANXARI
            </span>

            <span
              style={{
                color: "#888",
                marginLeft: "12px",
                fontSize:
                  "0.88rem",
              }}
            >
              Admin Panel
            </span>

          </div>

          <button
            className="btn btn-danger"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </div >


      {/* MAIN */}
      < div className="container pb-5" >

        {/* TOP */}
        < div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3 mb-4" >

          <div>

            <h4
              style={{
                fontFamily:
                  "Playfair Display, serif",

                color:
                  "#f0f0f0",

                marginBottom:
                  "4px",
              }}
            >
              All Bookings
            </h4>

            <p
              style={{
                color: "#888",
                fontSize:
                  "0.85rem",
              }}
            >
              Total:
              {
                filteredBookings.length
              }{" "}
              booking(s)
            </p>

          </div>


          {/* FILTERS */}
          <div className="d-flex flex-wrap gap-2">

            <input
              type="text"
              placeholder="0300-1234567"
              className="form-control"
              style={{
                width: "180px",
                backgroundColor:
                  "#242424",
                border:
                  "1px solid #333",
                color: "#fff",
              }}
              value={searchTerm}
              onChange={(e) => {

                setSearchTerm(
                  e.target.value
                );

                setCurrentPage(1);
              }}
            />


            <input
              type="date"
              className="form-control"
              style={{
                width: "180px",
                backgroundColor:
                  "#242424",
                border:
                  "1px solid #333",
                color: "#fff",
              }}
              value={selectedDate}
              onChange={(e) => {

                setSelectedDate(
                  e.target.value
                );

                setCurrentPage(1);
              }}
            />


            <select
              className="form-select"
              style={{
                width: "120px",
                backgroundColor:
                  "#242424",
                border:
                  "1px solid #333",
                color: "#fff",
              }}
              value={rowsPerPage}
              onChange={(e) => {

                setRowsPerPage(
                  Number(
                    e.target.value
                  )
                );

                setCurrentPage(1);
              }}
            >

              <option value={5}>
                10 Rows
              </option>

              <option value={50}>
                50 Rows
              </option>

              <option value={100}>
                100 Rows
              </option>

              <option value={500}>
                500 Rows
              </option>

            </select>


            <button
              className="btn btn-outline-gold btn-sm"
              onClick={fetchBookings}
            >
              Refresh
            </button>

          </div>

        </div >


        {/* TABLE */}
        < div
          className="table-responsive"
          style={{
            backgroundColor:
              "#242424",

            borderRadius:
              "8px",

            border:
              "1px solid #333",
          }}
        >

          <table className="table admin-table mb-0">

            <thead>

              <tr>

                <th>#</th>

                <th>Name</th>

                <th>Phone</th>

                <th>Service</th>

                <th>Date</th>

                <th>Time</th>

                <th>Status</th>

                <th>Change</th>

                <th>Actions</th>

              </tr>

            </thead>


            <tbody>

              {
                currentBookings.length === 0

                  ? (

                    <tr>

                      <td
                        colSpan="9"
                        className="text-center py-5"
                        style={{
                          color:
                            "#777",
                        }}
                      >
                        No bookings found.
                      </td>

                    </tr>
                  )

                  : currentBookings.map(
                    (
                      booking,
                      index
                    ) => (

                      <tr
                        key={booking._id}
                      >

                        <td
                          style={{
                            color:
                              "#666",
                          }}
                        >
                          {
                            indexOfFirstBooking +
                            index +
                            1
                          }
                        </td>

                        <td>
                          {
                            booking.name
                          }
                        </td>

                        <td>
                          {
                            booking.phone
                          }
                        </td>

                        <td>
                          {
                            booking.service
                          }
                        </td>

                        <td>
                          {
                            booking.date
                          }
                        </td>

                        <td>
                          {
                            booking.time
                          }
                        </td>

                        <td>

                          <StatusBadge
                            status={
                              booking.status
                            }
                          />

                        </td>

                        <td>

                          <select
                            className="form-select form-select-sm"
                            style={{
                              backgroundColor:
                                "#1a1a1a",

                              color:
                                "#c9a84c",

                              border:
                                "1px solid #444",
                            }}

                            value={
                              booking.status
                            }

                            onChange={(e) =>
                              handleStatusChange(
                                booking._id,
                                e.target.value
                              )
                            }
                          >

                            <option value="Pending">
                              Pending
                            </option>

                            <option value="Scheduled">
                              Scheduled
                            </option>

                            <option value="Cancelled">
                              Cancelled
                            </option>

                          </select>

                        </td>

                        <td>

                          <div className="d-flex gap-2">

                            <button
                              className="btn btn-sm"
                              style={{
                                backgroundColor:
                                  "#2c2c2c",

                                color:
                                  "#c9a84c",

                                border:
                                  "1px solid #444",
                              }}

                              onClick={() =>
                                openEditModal(
                                  booking
                                )
                              }
                            >
                              <i className="bi bi-pencil"></i>
                            </button>


                            <button
                              className="btn btn-sm"
                              style={{
                                backgroundColor:
                                  "#2c2c2c",

                                color:
                                  "#ef5350",

                                border:
                                  "1px solid #ef535055",
                              }}

                              onClick={() =>
                                openDeleteModal(
                                  booking._id
                                )
                              }
                            >
                              <i className="bi bi-trash"></i>
                            </button>

                          </div>

                        </td>

                      </tr>
                    )
                  )
              }

            </tbody>

          </table>

        </div >


        {/* PAGINATION */}
        {
          totalPages > 1 && (

            <div className="d-flex justify-content-center mt-4">

              <ul className="pagination">

                {
                  Array.from(
                    {
                      length:
                        totalPages,
                    },

                    (_, index) => (

                      <li
                        key={index}
                        className={`page-item ${currentPage ===
                          index + 1
                          ? "active"
                          : ""
                          }`}
                      >

                        <button
                          className="page-link"

                          onClick={() =>
                            setCurrentPage(
                              index + 1
                            )
                          }

                          style={{
                            backgroundColor:
                              currentPage ===
                                index + 1
                                ? "#c9a84c"
                                : "#242424",

                            color:
                              currentPage ===
                                index + 1
                                ? "#000"
                                : "#fff",

                            border:
                              "1px solid #333",
                          }}
                        >
                          {index + 1}
                        </button>

                      </li>
                    )
                  )
                }

              </ul>

            </div>
          )
        }
      </div >

{/* ===== EDIT MODAL ===== */}
{
  showEditModal && editData && (
    <div
      className="modal d-block anxari-modal"
      style={{
        backgroundColor: "rgba(0,0,0,0.7)",
      }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">
              Edit Booking
            </h5>

            <button
              className="btn-close"
              onClick={() =>
                setShowEditModal(false)
              }
            ></button>
          </div>

          <form
            onSubmit={handleEditSubmit}
          >
            <div className="modal-body">

              <div className="row g-3">

                <div className="col-md-6">
                  <label className="form-label">
                    Customer Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={editData.name}
                    onChange={handleEditChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">
                    Phone
                  </label>

                  <input
                    type="text"
                    name="phone"
                    className="form-control"
                    value={editData.phone}
                    onChange={handleEditChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">
                    Service
                  </label>

                  <select
                    name="service"
                    className="form-select"
                    value={editData.service}
                    onChange={handleEditChange}
                  >
                    {
                      servicesList.map(
                        (service) => (
                          <option
                            key={service}
                            value={service}
                          >
                            {service}
                          </option>
                        )
                      )
                    }
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label">
                    Date
                  </label>

                  <input
                    type="date"
                    name="date"
                    className="form-control"
                    value={editData.date}
                    onChange={handleEditChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">
                    Time
                  </label>

                  <input
                    type="text"
                    name="time"
                    className="form-control"
                    value={editData.time}
                    onChange={handleEditChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">
                    Status
                  </label>

                  <select
                    name="status"
                    className="form-select"
                    value={editData.status}
                    onChange={handleEditChange}
                  >
                    <option value="Pending">
                      Pending
                    </option>

                    <option value="Scheduled">
                      Scheduled
                    </option>

                    <option value="Cancelled">
                      Cancelled
                    </option>
                  </select>
                </div>

                <div className="col-12">
                  <label className="form-label">
                    Message
                  </label>

                  <textarea
                    name="message"
                    className="form-control"
                    rows="3"
                    value={editData.message}
                    onChange={handleEditChange}
                  ></textarea>
                </div>

              </div>
            </div>

            <div className="modal-footer">

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() =>
                  setShowEditModal(false)
                }
              >
                Cancel
              </button>

              <button
                type="submit"
                className="btn btn-warning"
                disabled={editLoading}
              >
                {
                  editLoading
                    ? "Saving..."
                    : "Save Changes"
                }
              </button>

            </div>
          </form>

        </div>
      </div>
    </div>
  )
}


{/* ===== DELETE MODAL ===== */}
{
  showDeleteModal && (
    <div
      className="modal d-block anxari-modal"
      style={{
        backgroundColor: "rgba(0,0,0,0.7)",
      }}
    >
      <div className="modal-dialog modal-dialog-centered modal-sm">
        <div className="modal-content">

          <div className="modal-body text-center py-4">

            <i
              className="bi bi-exclamation-triangle"
              style={{
                fontSize: "2rem",
                color: "#ef5350",
              }}
            ></i>

            <h5 className="mt-3">
              Delete Booking?
            </h5>

            <p
              style={{
                color: "#777",
              }}
            >
              This action cannot be undone.
            </p>

            <div className="d-flex justify-content-center gap-2 mt-4">

              <button
                className="btn btn-secondary"
                onClick={() =>
                  setShowDeleteModal(false)
                }
              >
                Cancel
              </button>

              <button
                className="btn btn-danger"
                onClick={handleDelete}
                disabled={deleteLoading}
              >
                {
                  deleteLoading
                    ? "Deleting..."
                    : "Delete"
                }
              </button>

            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

    </div >
  );
}

export default AdminPanel;