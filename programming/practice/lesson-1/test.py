# numbers = [1,2,3,4,5]
# print(numbers)

# numbers.append(6)

# numbers = [1,2,3,4,5,6,7,8,9,10]
# print(numbers[::4])



shamol = int(input("Shamol (m/s): "))

if shamol > 10:
    print("Parvoz taqiqlangan")
else:
    zaryad = 100
    nuqtalar = [] 
    sabab = ""

    while True:
        javob = input("Masofa (km) yoki stop: ")

        if javob == "stop":
            sabab = "Marshrut tugadi."
            break

        masofa = int(javob)
        sarf = masofa * 2  

        if sarf > zaryad:
            sabab = "Zaryad yetmadi."
            break

        zaryad = zaryad - sarf
        nuqtalar.append(masofa)

        if zaryad < 20:
            sabab = "Zaryad 20 foiz dan kam qoldi"
            break

    print("Bajarilgan nuqtalar:", len(nuqtalar))
    print("Qoldiq zaryad: " + str(zaryad) + "%")
    print("Sabab:", sabab)
