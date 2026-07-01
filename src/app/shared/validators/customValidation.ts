
export class CustomRegex {

  static password =
    '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[$@$!%*?&])[A-Za-z\\d$@$!%*?&]{8,}$';

  static onlyText = '^[a-zA-Z]*$';

  static onlyNums = '^[0-9]+$';

  static username = '^[a-zA-Z ]*$';

  static email =
    '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,100}$';

  static updateEmail =
    '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,100}$';

  static website =
    '^(https?:\\/\\/)?([a-zA-Z0-9-]+\\.)+[a-zA-Z]{2,}(\\/\\S*)?$';

  static number = '^[0-9]+$';

}