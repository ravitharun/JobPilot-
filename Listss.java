import java.util.Arrays;
import java.util.List;

public class Listss {
    public static void main(String[] args) {
        String exp = "0";
        List<String> experienceList = Arrays.asList(
                "0 Yrs",
                "0-1 Yrs",
                "0-2 Yrs",
                "0-3 Yrs",
                "0-5 Yrs",
                "1-2 Yrs",
                "1-3 Yrs",
                "2-3 Yrs",
                "2-5 Yrs",
                "3-5 Yrs",
                "3-7 Yrs",
                "5-8 Yrs",
                "5-10 Yrs");
        System.err.println(experienceList.contains("0-1 Yrs"));

    }
}
