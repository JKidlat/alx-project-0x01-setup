import { UserProps } from "@/interfaces";

const UserCard: React.FC<UserProps> = ({ id, name, username, email, phone, website, company, address }) => {
  return (
    <div className="max-w-md mx-auto my-6 p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
      <h2 className="text-2xl font-semibold text-gray-800">{name}</h2>
      <p className="text-gray-500">@{username}</p>
      <p className="text-gray-600 mt-2">{email}</p>
      <p className="text-gray-600">{phone}</p>
      <p className="text-blue-600 underline">
        <a href={`http://${website}`} target="_blank" rel="noopener noreferrer">
          {website}
        </a>
      </p>
      <p className="mt-2 text-gray-600">
        <span className="font-medium">Company:</span> {company.name}
      </p>
      <p className="text-gray-600">
        <span className="font-medium">Address:</span> {address.street}, {address.city}
      </p>
      <div className="mt-2 text-sm text-gray-500">User ID: {id}</div>
    </div>
  );
};

export default UserCard;
