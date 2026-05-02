import { useEffect, useState } from "react";
import { Log } from "../logging_middleware/log";
import "./App.css";

function App() {
  const [data, setData] = useState([]);
  const [view, setView] = useState([]);
  const [type, setType] = useState("all");
  const [page, setPage] = useState(1);
  const [isPriorityMode, setIsPriorityMode] = useState(false);
  const [viewedNotifications, setViewedNotifications] = useState(new Set());
  const [selectedNotification, setSelectedNotification] = useState(null);

  const limit = 5;

  // fetch notifications
  useEffect(() => {
    fetch("http://20.207.122.28/evaluation-service/notifications")
      .then(res => res.json())
      .then(res => {
        setData(res.notifications);
        Log("frontend", "info", "component", "data fetched");
      })
      .catch(() => {
        // fallback data
        const dummy = [
          { id: 1, type: "placement", message: "TCS Hiring", timestamp: "2026-05-01" },
          { id: 11, type: "event", message: "Global Web3 Hackathon", timestamp: "2026-05-01" },
          { id: 21, type: "result", message: "Mid-Term Exam Results Declared", timestamp: "2026-05-01" },
          { id: 2, type: "placement", message: "Infosys Hiring", timestamp: "2026-05-02" },
          { id: 12, type: "event", message: "AI Innovation Hackathon", timestamp: "2026-05-02" },
          { id: 22, type: "result", message: "AI Hackathon Winners Announced", timestamp: "2026-05-02" },
          { id: 3, type: "placement", message: "Wipro Hiring", timestamp: "2026-05-03" },
          { id: 13, type: "event", message: "Google Cloud Hackathon", timestamp: "2026-05-03" },
          { id: 23, type: "result", message: "Final Year Exam Scores", timestamp: "2026-05-03" },
          { id: 4, type: "placement", message: "Amazon Off-Campus", timestamp: "2026-05-04" },
          { id: 14, type: "event", message: "Cybersecurity Hackathon", timestamp: "2026-05-04" },
          { id: 24, type: "result", message: "Web3 Hackathon Results", timestamp: "2026-05-04" },
          { id: 5, type: "placement", message: "Google SWE Internship", timestamp: "2026-05-05" },
          { id: 15, type: "event", message: "Smart City Hackathon", timestamp: "2026-05-05" },
          { id: 25, type: "result", message: "Practical Exam Grades Updated", timestamp: "2026-05-05" },
          { id: 6, type: "placement", message: "Microsoft SDE 1 Drive", timestamp: "2026-05-06" },
          { id: 16, type: "event", message: "FinTech App Hackathon", timestamp: "2026-05-06" },
          { id: 26, type: "result", message: "Google Cloud Hackathon Winners", timestamp: "2026-05-06" },
          { id: 7, type: "placement", message: "Meta Recruitment", timestamp: "2026-05-07" },
          { id: 17, type: "event", message: "HealthTech Hackathon", timestamp: "2026-05-07" },
          { id: 27, type: "result", message: "Semester 6 Exam Results", timestamp: "2026-05-07" },
          { id: 8, type: "placement", message: "Flipkart Software Dev", timestamp: "2026-05-08" },
          { id: 18, type: "event", message: "Open Source Hackathon", timestamp: "2026-05-08" },
          { id: 28, type: "result", message: "Cybersecurity Hackathon Ranks", timestamp: "2026-05-08" },
          { id: 9, type: "placement", message: "Deloitte Hackathon Hiring", timestamp: "2026-05-09" },
          { id: 19, type: "event", message: "Campus Hackathon 2026", timestamp: "2026-05-09" },
          { id: 29, type: "result", message: "Re-evaluation Exam Scores", timestamp: "2026-05-09" },
          { id: 10, type: "placement", message: "IBM Campus Drive", timestamp: "2026-05-10" },
          { id: 20, type: "event", message: "Blockchain Hackathon", timestamp: "2026-05-10" },
          { id: 30, type: "result", message: "Smart City Hackathon Result", timestamp: "2026-05-10" }
        ];

        setData(dummy);
        Log("frontend", "error", "component", "api failed");
      });
  }, []);

  // process data
  useEffect(() => {
    let temp = [...data];

    // filter
    if (type !== "all") {
      temp = temp.filter(n => n.type === type);
    }

    // Determine importance based on message keywords and notification type
    const getPriority = (notification) => {
      if (!isPriorityMode) return 1; // Everything has same priority if not in priority mode
      
      const msg = notification.message.toLowerCase();
      
      // High importance: Major tech companies and crucial exams
      if (msg.includes('google') || msg.includes('microsoft') || msg.includes('meta') || msg.includes('amazon') || msg.includes('final year')) {
        return 1; // Top priority
      }
      
      // Medium importance: Mass hirers and regular exams
      if (msg.includes('tcs') || msg.includes('infosys') || msg.includes('wipro') || msg.includes('mid-term') || msg.includes('semester')) {
        return 2; // Second priority
      }
      
      // Default type-based fallback for others
      const typePriority = { result: 3, placement: 4, event: 5 };
      return typePriority[notification.type] || 5;
    };

    temp.sort((a, b) => {
      const aPriority = getPriority(a);
      const bPriority = getPriority(b);
      
      // Primary sort: Importance / Priority score (lower number = higher priority)
      if (aPriority !== bPriority) {
        return aPriority - bPriority;
      }
      
      // Secondary sort: Timestamp (newest first)
      return new Date(b.timestamp) - new Date(a.timestamp);
    });

    // pagination
    const start = (page - 1) * limit;
    const end = start + limit;

    setView(temp.slice(start, end));
  }, [data, type, page, isPriorityMode]);

  const handleNotificationClick = (notification) => {
    setViewedNotifications(new Set([...viewedNotifications, notification.id]));
    setSelectedNotification(notification);
  };

  const closeDetail = () => {
    setSelectedNotification(null);
  };

  return (
    <div className="app-container">
      <h2 className="header">Notifications</h2>

      {/* actions */}
      <div className="filter-container" style={{ display: 'flex', gap: '10px' }}>
        <button 
          className={`btn ${isPriorityMode ? 'btn-primary' : ''}`}
          onClick={() => {
            setIsPriorityMode(!isPriorityMode);
            setPage(1);
          }}
        >
          {isPriorityMode ? 'Priority: ON' : 'Priority: OFF'}
        </button>
        
        {/* filter */}
        <select className="filter-select" onChange={(e) => {
          setType(e.target.value);
          setPage(1);
          Log("frontend", "info", "component", "filter changed");
        }}>
          <option value="all">All Notifications</option>
          <option value="placement">Placement</option>
          <option value="event">Event</option>
          <option value="result">Result</option>
        </select>
      </div>

      {/* list */}
      <div className="notification-list">
        {view.map(n => (
          <div 
            key={n.id} 
            className="notification-card"
            onClick={() => handleNotificationClick(n)}
          >
            <div className="card-header">
              <span className={`badge ${n.type}`}>{n.type}</span>
              <div className={`viewed-indicator ${viewedNotifications.has(n.id) ? 'viewed' : 'unviewed'}`}></div>
            </div>
            <p className="notification-message">{n.message}</p>
            <span className="notification-time">{n.timestamp}</span>
          </div>
        ))}
      </div>

      {/* detail modal */}
      {selectedNotification && (
        <div className="modal-overlay" onClick={closeDetail}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Notification Details</h3>
              <button className="modal-close" onClick={closeDetail}>Close</button>
            </div>
            <div className="modal-body">
              <div className="detail-section">
                <label>Type</label>
                <p className={`detail-type ${selectedNotification.type}`}>{selectedNotification.type}</p>
              </div>
              <div className="detail-section">
                <label>Title</label>
                <p className="detail-message">{selectedNotification.message}</p>
              </div>
              <div className="detail-section">
                <label>Date</label>
                <p className="detail-time">{selectedNotification.timestamp}</p>
              </div>
              <div className="detail-section">
                <label>Description</label>
                <p className="detail-description">
                  {selectedNotification.type === 'placement' && 'This is a recruitment notification from a company. Click to view the full details and apply for the position.'}
                  {selectedNotification.type === 'event' && 'This is a hackathon event notification. Interested candidates can register and participate.'}
                  {selectedNotification.type === 'result' && 'This notification contains important exam or competition results. Check your portal for detailed scores.'}
                </p>
              </div>
              <div className="detail-section">
                <label>Status</label>
                <p className="detail-status">Read</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* pagination */}
      <div className="pagination">
        <button className="btn" onClick={() => setPage(page - 1)} disabled={page === 1}>
          &larr; Previous
        </button>
        <span className="page-info">Page {page}</span>
        <button className="btn btn-primary" onClick={() => setPage(page + 1)} disabled={view.length < limit}>
          Next &rarr;
        </button>
      </div>
    </div>
  );
}

export default App;