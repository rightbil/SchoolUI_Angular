export interface Student {
  
  studentId: number;
  firstName?: string | undefined;
  middleName?: string;
  lastName?: string;
  dateOfBirth?: string;
  gender?: string | undefined;
  registrationDate?: Date;
  photo?: string;
  kifleKetema?: string;
  kebele?: string;
  houseNumber?: string;
  phone?: string;
  comment?: string;
  isActive?: boolean;
}
