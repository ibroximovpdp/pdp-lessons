while True:
  dist = int(input(""))

  if dist <= 3:
    left = input("obstacle on left, yes/no")
    right = input("obstacle on right, yes/no")

    if right == "n":
      print("Turn Right")
    elif left == "n":
      print("Turn Left")
    else:
      print("Stop, no direction")

  else:
    print("Move Forward")