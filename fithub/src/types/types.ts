export interface Image {
  id: number;
  url: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  description: string;
  refreshToken: string;
  isActive: boolean;
  imageId: number;
}

export interface Team {
  id: number;
  name: string;
  description: string;
  day: string;
  time: string;
  maxParticipants: number;
  userId: number;
  imageId: number;
}

export interface Rating {
  id: number;
  teamId: number;
  userId: number;
  numStars: number;
}

export interface Booking {
  id: number;
  userId: number;
  teamId: number;
}

export interface UserListItem {
  id: number;
  name: string;
  email: string;
  image: Pick<Image, 'url'>;
}

export interface UserDetails extends Pick<User, 'id' | 'name' | 'description' | 'email' | 'isActive'> {
  image: Pick<Image, 'url'>;
}

export interface TeamListRating extends Pick<Rating, 'id' | 'numStars' | 'userId'> {}

export interface TeamListItem extends Pick<Team, 'id' | 'name'> {
  image: Pick<Image, 'url'>;
  user: Pick<User, 'id' | 'name' | 'description'>;
  ratings: TeamListRating[];
}

export interface TeamDetails extends Team {
  user: Pick<User, 'name'> & {
    image: Pick<Image, 'url'>;
  };
  image: Pick<Image, 'url'>;
  ratings: TeamListRating[];
}

export interface BookingListItem extends Booking {
  user: Pick<User, 'name'>;
  team: Pick<Team, 'name'>;
}

export interface AverageRatingResponse {
  _avg: {
    numStars: number | null;
  };
}

export interface CreateUserRequest {
  name: string;
  email: string;
  password: string;
  description: string;
  refreshToken?: string;
  imageId: number;
  isActive?: boolean;
}

export interface UpdateUserRequest {
  name: string;
  email: string;
  password?: string;
  description: string;
  refreshToken?: string;
  imageId: number;
  isActive: boolean;
}

export interface CreateBookingRequest {
  teamId: number;
}

export interface CreateRatingRequest {
  teamId: number;
  numStars: number;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: Pick<User, 'id' | 'name'>;
}

export interface RefreshTokenRequest {
  refresh_token: string;
}

export interface RefreshTokenResponse {
  access_token: string | null;
}

export interface UserFromTokenResponse {
  userId: number;
}

export interface MessageResponse {
  message: string;
}

export interface ErrorResponse {
  error?: string;
  message?: string;
}
