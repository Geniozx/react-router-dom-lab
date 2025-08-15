import { Link } from 'react-router-dom';

const MailboxList = ({ mailboxes }) => {
    return (
    <div>
      <h2>All Mailboxes</h2>
      {mailboxes.length === 0 ? (
        <p>No mailboxes yet.</p>
      ) : (
        <div style={{ display: "flex", gap: "10px" }}>
          {mailboxes.map((mailbox) => (
            <Link
              key={mailbox._id}
              to={`/mailboxes/${mailbox._id}`}
              style={{
                display: "inline-block",
                width: "60px",
                height: "60px",
                border: "1px solid black",
                textAlign: "center",
                lineHeight: "60px",
              }}
            >
              {mailbox._id}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default MailboxList;