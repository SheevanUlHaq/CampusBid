import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import chatService from "../services/chatService.js";
import { useAuth } from "../context/AuthContext.jsx";
import Container from "../components/ui/Container.jsx";
import Card from "../components/ui/Card.jsx";

function Conversations() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    chatService
      .getMyConversations()
      .then((data) => setConversations(data.conversations))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Container className="py-10 max-w-2xl">
      <h1 className="text-2xl font-semibold text-gray-900">Messages</h1>
      <p className="text-gray-500 mt-1">
        Chats unlock after a purchase or won auction.
      </p>

      {loading && <p className="text-gray-400 mt-10 text-center">Loading...</p>}

      {!loading && conversations.length === 0 && (
        <p className="text-gray-400 mt-10 text-center">No conversations yet.</p>
      )}

      <div className="space-y-3 mt-6">
        {conversations.map((conv) => {
          const otherPerson =
            conv.buyer._id === user.id ? conv.seller : conv.buyer;
          return (
            <Link key={conv._id} to={`/messages/${conv._id}`}>
              <Card hoverable className="flex items-center gap-4">
                <img
                  src={conv.listing.images[0]}
                  alt=""
                  className="w-14 h-14 rounded-lg object-cover"
                />
                <div>
                  <p className="font-medium text-gray-900">
                    {conv.listing.title}
                  </p>
                  <p className="text-sm text-gray-500">
                    with {otherPerson.name}
                  </p>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </Container>
  );
}

export default Conversations;
