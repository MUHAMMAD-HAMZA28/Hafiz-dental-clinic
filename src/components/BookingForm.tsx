"use client";

import React, { useState, useEffect } from "react";
import { Send, MapPin, PhoneCall, CalendarDays, Trash2, Clock } from "lucide-react";
import styles from "./BookingForm.module.css";

interface Appointment {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
}

export default function BookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  
  const [savedAppointment, setSavedAppointment] = useState<Appointment | null>(null);

  // Load appointment from localStorage
  useEffect(() => {
    const localAppt = localStorage.getItem("hafiz_appointment");
    if (localAppt) {
      try {
        setSavedAppointment(JSON.parse(localAppt));
      } catch (e) {
        console.error("Error parsing stored appointment", e);
      }
    }
  }, []);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !phone || !service || !date || !time) {
      alert("Please fill in all the details.");
      return;
    }

    const appt: Appointment = { name, phone, service, date, time };
    
    // Save to local storage
    localStorage.setItem("hafiz_appointment", JSON.stringify(appt));
    setSavedAppointment(appt);

    // Format WhatsApp message
    const message = `Hello Hafiz Dental Clinic, I would like to book a dental appointment:
- Name: ${name}
- Phone: ${phone}
- Service: ${service}
- Date: ${date}
- Time: ${time}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/923004374908?text=${encodedMessage}`;

    // Open WhatsApp in new tab
    window.open(whatsappUrl, "_blank");

    // Clear form inputs
    setName("");
    setPhone("");
    setService("");
    setDate("");
    setTime("");
  };

  const handleCancelAppointment = () => {
    if (window.confirm("Are you sure you want to cancel your booked appointment?")) {
      localStorage.removeItem("hafiz_appointment");
      setSavedAppointment(null);
    }
  };

  return (
    <section id="booking" className={`section-padding ${styles.bookingSection}`}>
      <div className="container">
        <div className={styles.grid}>
          
          {/* Left Column: Form or Stored Appointment */}
          <div className={styles.formCard}>
            {savedAppointment ? (
              <div className={styles.appointmentCard}>
                <div className={styles.cardHeader}>
                  <h3 className={styles.cardTitle}>Upcoming Appointment</h3>
                  <CalendarDays size={24} />
                </div>
                
                <div className={styles.cardDetails}>
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>Patient Name</span>
                    <span className={styles.detailVal}>{savedAppointment.name}</span>
                  </div>
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>Contact Number</span>
                    <span className={styles.detailVal}>{savedAppointment.phone}</span>
                  </div>
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>Selected Service</span>
                    <span className={styles.detailVal}>{savedAppointment.service}</span>
                  </div>
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>Appointment Date</span>
                    <span className={styles.detailVal}>{savedAppointment.date}</span>
                  </div>
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>Preferred Time</span>
                    <span className={styles.detailVal}>{savedAppointment.time}</span>
                  </div>
                </div>

                <p style={{ fontSize: "0.85rem", opacity: 0.8, marginTop: "10px", lineHeight: "1.4" }}>
                  * We have opened WhatsApp to submit your request. If your chat didn't load, you can retry or contact us directly at 0300 4374908.
                </p>

                <button className={styles.cancelBtn} onClick={handleCancelAppointment}>
                  <Trash2 size={16} style={{ display: "inline", marginRight: "6px", verticalAlign: "middle" }} />
                  Cancel Appointment
                </button>
              </div>
            ) : (
              <form onSubmit={handleBooking}>
                <h3 className={styles.formTitle}>Book an Appointment</h3>
                <p className={styles.formSub}>
                  Fill in your details below. Submitting will send a direct confirmation message to Dr. Hafiz on WhatsApp to lock your slot.
                </p>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Your Name</label>
                  <input
                    type="text"
                    className={styles.input}
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Contact Number</label>
                  <input
                    type="tel"
                    className={styles.input}
                    placeholder="e.g. 0300 1234567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Dental Service</label>
                  <select
                    className={styles.select}
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    required
                  >
                    <option value="">Select a treatment</option>
                    <option value="General Consultation & Checkup">General Consultation & Checkup</option>
                    <option value="Teeth Whitening & Scaling">Teeth Whitening & Scaling</option>
                    <option value="Orthodontics (Braces)">Orthodontics (Braces)</option>
                    <option value="Root Canal Treatment">Root Canal Treatment</option>
                    <option value="Dental Implants & Crowns">Dental Implants & Crowns</option>
                    <option value="Pediatric Care">Pediatric (Kids) Dentistry</option>
                  </select>
                </div>

                <div className={styles.row}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Date</label>
                    <input
                      type="date"
                      className={styles.input}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Preferred Time Slot</label>
                    <select
                      className={styles.select}
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      required
                    >
                      <option value="">Select time</option>
                      <option value="05:00 PM">05:00 PM</option>
                      <option value="06:00 PM">06:00 PM</option>
                      <option value="07:00 PM">07:00 PM</option>
                      <option value="08:00 PM">08:00 PM</option>
                      <option value="09:00 PM">09:00 PM</option>
                      <option value="10:00 PM">10:00 PM</option>
                    </select>
                  </div>
                </div>

                <button type="submit" className={styles.submitBtn}>
                  <Send size={18} />
                  Book via WhatsApp
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Contact Details & Schedule */}
          <div className={styles.infoColumn}>
            
            <div className={styles.infoBlock}>
              <div className={styles.iconBox}>
                <MapPin size={24} />
              </div>
              <div className={styles.infoContent}>
                <h4 className={styles.infoTitle}>Clinic Address</h4>
                <p className={styles.infoDesc}>
                  Main Walton Rd, near Al Rehman Clinic,<br />
                  Shahtaj Colony, Shah Taj Colony, Lahore,<br />
                  Pakistan, 54000
                </p>
              </div>
            </div>

            <div className={styles.infoBlock}>
              <div className={styles.iconBox}>
                <PhoneCall size={24} />
              </div>
              <div className={styles.infoContent}>
                <h4 className={styles.infoTitle}>Call / WhatsApp</h4>
                <p className={styles.infoDesc} style={{ fontWeight: 600 }}>
                  0300 4374908
                </p>
                <p className={styles.infoDesc}>
                  Call us during operating hours or drop a message anytime.
                </p>
              </div>
            </div>

            <div className={styles.infoBlock}>
              <div className={styles.iconBox}>
                <Clock size={24} />
              </div>
              <div className={styles.infoContent}>
                <h4 className={styles.infoTitle}>Operating Hours</h4>
                <p className={styles.infoDesc}>
                  <strong>Monday - Saturday:</strong> 5:00 PM - 10:00 PM
                </p>
                <p className={styles.infoDesc}>
                  <strong>Sunday:</strong> Closed
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
