# nested = [1, 2, [3, 4, [5, [6, [7, [8, [9]]]]]]]

# def flatten_list(nested_list):
#     answer = []
#     for item in nested_list:
#         if isinstance(item, list):
#             answer.extend(flatten_list(item))
#         else:
#             answer.append(item)
#     return answer

# print(flatten_list(nested))



# def calculate_perimeter(length, width):
#     return 2 * (length + width)
# length = 5
# width = 3
# result = calculate_perimeter(length, width)

# print(f"The perimeter of the rectangle is: {result}")





# def calculate_area(length, width):
#     return length * width

# length = 5
# width = 3
# result = calculate_area(length, width)

# print(f"The area of the rectangle is: {result}")



# def check_odd_even(number):
#     if number % 2 == 0:
#         return "Juft"
#     else:
#         return "Toq"

# number = 8
# result = check_odd_even(number)

# print(f"The number {number} is {result}")



# def find_max(num1, num2, num3):
#     if num1 >= num2 and num1 >= num3:
#         return num1
#     elif num2 >= num1 and num2 >= num3:
#         return num2
#     else:
#         return num3

# a = 15
# b = 27
# c = 9
# result = find_max(a, b, c)

# print(result)



# def factorial(n):
#     result = 1
#     for i in range(1, n + 1):
#         result *= i
#     return result

# number = 5
# result = factorial(number)

# print(f"The factorial of {number} is: {result}")



def fibonacci(n):
    if n <= 0:
        return []
    elif n == 1:
        return [0]
    
    sequence = [0, 1]
    while len(sequence) < n:
        next_number = sequence[-1] + sequence[-2]
        sequence.append(next_number)
        
    return sequence

number = 7
result = fibonacci(number)

print(f"The first {number} terms of the Fibonacci sequence are: {result}")
